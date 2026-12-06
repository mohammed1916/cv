// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene ids match the phases in index.jsx. Each phase is one kind of frame in the trace.
const PHASE_TEXT = {
  start: 'Before the search starts, no key is in the pattern and the total is zero.',
  extend: 'A key joins the pattern only when the move to it is allowed. The keypad shows the pattern built so far.',
  blocked: 'The move would pass over a key that is not in the pattern yet, so the search skips this move.',
  count: 'When the pattern reaches the minimum length, the total grows by one.',
  done: 'Every start key has been searched, so the total is the answer.',
}

// How many frames of one phase to draw. Longer runs have many more frames than fit on screen.
const MAX_FRAMES = 6

// A sample run with a blocked move, used when the current input never reaches a phase.
const SAMPLE_INPUT = '{"m":1,"n":3}'

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = scene.id
  if (!PHASE_TEXT[phase]) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return [{ title: scene.title, narration: PHASE_TEXT[phase] }]
  return frames.map(frame => ({ title: scene.title, narration: `${PHASE_TEXT[phase]} ${frame.message}`, frame }))
}

// Keypad layout: keys 1 to 9 in three rows. Visited keys are numbered in the order they joined.
function Keypad({ path, blocked }) {
  const order = new Map(path.map((key, i) => [key, i + 1]))
  const current = path[path.length - 1]
  return <table aria-label="Keypad with the current pattern" style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <tbody>{[0, 1, 2].map(row => <tr key={row}>{[0, 1, 2].map(col => {
      const key = row * 3 + col + 1
      const step = order.get(key)
      return <td key={key} data-key={key} style={{
        width: 44, height: 38, textAlign: 'center', color: 'var(--text)', border: '1px solid var(--text-muted)',
        background: key === current ? 'var(--primary)' : step ? 'var(--surface2)' : 'transparent',
        outline: key === blocked ? '2px dashed var(--warning)' : 'none',
      }}>
        <div>{key}</div>
        {step && <small>{step}</small>}
      </td>
    })}</tr>)}</tbody>
  </table>
}

// One frame of the search: the keypad, the running total, and the reason for the step.
function Frame({ frame, total }) {
  return <figure style={{ margin: '8px 0' }}>
    <Keypad path={frame.path} blocked={frame.blocked} />
    <output aria-label="Pattern state">
      {frame.path.length ? `pattern ${frame.path.join(' - ')}` : 'no pattern yet'} · counted {frame.total} of {total}
    </output>
    {frame.compare && <p aria-label="Length check">
      Length {frame.compare.left.value} {frame.compare.op} minimum {frame.compare.right.value}: {frame.compare.verdict}
    </p>}
    <p>{frame.why}</p>
  </figure>
}

export default function LearningScenes({ scene, run }) {
  const phase = scene.id
  if (!PHASE_TEXT[phase]) return <p>{scene.title}</p>

  const own = run ? run.frames.filter(frame => frame.phase === phase) : []
  const sample = own.length ? null : buildTrace(parseInput(SAMPLE_INPUT))
  const frames = own.length ? own : sample.frames.filter(frame => frame.phase === phase)
  const total = own.length ? run.input.n : sample.input.n
  const shown = frames.slice(0, MAX_FRAMES)

  return <>
    <p>{PHASE_TEXT[phase]}</p>
    {!own.length && <p><em>This step does not run for the current input, so a sample run with lengths 1 to 3 is shown.</em></p>}
    {shown.map((frame, index) => <Frame key={index} frame={frame} total={total} />)}
    {frames.length > MAX_FRAMES && <p>Showing the first {MAX_FRAMES} of {frames.length} frames for this step.</p>}
  </>
}
