// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.
import { code } from './algorithm.js'

// Each scene maps to one kind of trace frame, so the picture matches the pseudocode line it sits beside.
const SCENE_FRAMES = {
  'count-values': { phase: 'init', line: 2, text: 'Start by counting the values. Their number n sets the range 0 to n, which has one more slot than the input.' },
  'expected-sum': { phase: 'expected', line: 3, text: 'Compute the sum the full range would have. Adding 0 through n gives n(n+1)/2, and that is the target the values should reach.' },
  'add-values': { phase: 'accumulate', line: 6, text: 'Walk the values one at a time. Each value is added to the running total, and its slot on the number line is marked as present.' },
  'finish': { phase: 'done', line: 7, text: 'Subtract the running total from the expected sum. The gap is the one value that never appeared.' },
}

export const SCENE_IDS = Object.keys(SCENE_FRAMES)

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' },
  open: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
  added: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, outline: '2px solid var(--text)' },
  missing: { background: 'var(--surface)', color: 'var(--text)', border: '2px dashed var(--text)', fontWeight: 700 },
}

// Narration for one scene. Returns one beat per matching frame; the frame is passed along so the picture can use it.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = SCENE_FRAMES[scene.id]
  if (!spec) return []
  return run.frames
    .filter(frame => frame.phase === spec.phase)
    .map(frame => ({ title: scene.title, narration: `${spec.text} ${frame.message}`, frame }))
}

// The number line 0..n. Filled cells are values already added, the outlined cell is the value being added,
// and the dashed cell is the missing number once the final frame is reached.
function NumberLine({ input, frame }) {
  const n = input.length
  const seen = new Set(input.slice(0, Math.max(0, frame.index + 1)))
  const current = frame.phase === 'accumulate' ? input[frame.index] : null
  const finished = frame.phase === 'done'
  return <div aria-label="Number line" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {Array.from({ length: n + 1 }, (_, value) => {
      const state = finished && value === frame.result ? 'missing'
        : value === current ? 'current'
        : seen.has(value) ? 'added' : 'open'
      return <span key={value} style={{ ...CELL.base, ...CELL[state] }}>
        {state === 'missing' ? '?' : value}
      </span>
    })}
  </div>
}

// The input values in their own order, so the walk along the array is visible.
function ValueStrip({ input, frame }) {
  if (!input.length) return <p><em>No values were given.</em></p>
  return <div aria-label="Input values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {input.map((value, index) => {
      const active = frame.phase === 'accumulate' && index === frame.index
      const done = frame.phase === 'accumulate' ? index < frame.index : frame.phase === 'done'
      const state = active ? 'current' : done ? 'added' : 'open'
      return <span key={index} style={{ ...CELL.base, ...CELL[state], display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
        <span>{value}</span><small>{index}</small>
      </span>
    })}
  </div>
}

function Sums({ frame }) {
  return <p role="status" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', margin: '6px 0' }}>
    <span>expected: <output>{frame.expected ?? '-'}</output></span>
    <span>total so far: <output>{frame.total}</output></span>
    {frame.phase === 'done' && <strong>missing = {frame.result}</strong>}
  </p>
}

// Draws the frame that the walkthrough beat points at. Falls back to the first matching frame of the run.
export default function LearningScenes({ scene, run, beat }) {
  const spec = SCENE_FRAMES[scene.id]
  if (!run || !spec) return null
  const frame = beat?.frame ?? run.frames.find(item => item.phase === spec.phase)
  if (!frame) return <p>This step does not run for the current input.</p>
  return <section aria-label={scene.title}>
    <ValueStrip input={run.input} frame={frame} />
    <NumberLine input={run.input} frame={frame} />
    <Sums frame={frame} />
    <p><small>Pseudocode line {spec.line}: <code>{code[spec.line - 1]?.trim()}</code></small></p>
  </section>
}
