// Scenes for the guided story. Every picture is drawn from the trace frames of the current run, or from a fixed sample run written for this page.
import { buildTrace } from './algorithm.js'

export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'rule-ends-are-one', title: 'Row ends are one' },
  { id: 'rule-interior-sum', title: 'Interior entries add two' },
  { id: 'edge-one-row', title: 'Only one row' },
  { id: 'impl-init', title: 'Setup' },
  { id: 'impl-row', title: 'Start a row' },
  { id: 'impl-cell', title: 'Fill an interior entry' },
  { id: 'impl-add', title: 'Finish a row' },
  { id: 'impl-done', title: 'Result' },
]

// Each implementation scene matches one line of the pseudocode in algorithm.js.
const IMPLEMENTATION_LINE = { 'impl-init': 2, 'impl-row': 4, 'impl-cell': 6, 'impl-add': 7, 'impl-done': 8 }

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Line 2 creates the empty list of finished rows. Nothing has been built yet.',
  'impl-row': 'Line 4 starts a row with one 1 for each place in it. Its two ends are final, and the middle entries are filled next.',
  'impl-cell': 'Line 6 sets one middle entry to the sum of the two entries directly above it in the previous row.',
  'impl-add': 'Line 7 appends the finished row to the list. Later rows read from it, but it never changes again.',
  'impl-done': 'Line 8 returns the list. Every requested row is present.',
}

const SCENE_TEXT = {
  'input-output': 'The input is one whole number, the count of rows to build. The output is that many rows of the triangle, the first row holding one entry and each later row holding one more.',
  'expected-answer': 'The answer is the finished triangle below. Each row is built from the row directly above it, so the rows appear in order from the top.',
  'rule-ends-are-one': 'Every row begins and ends with 1. These two entries have nothing to add, so they are always set to 1 and never computed.',
  'rule-interior-sum': 'Every other entry sits between two entries of the row above it, and equals their sum. The highlighted entry below is computed from the two highlighted entries above it.',
  'edge-one-row': 'With one row, the triangle is just the single entry 1. No interior entries exist, so no sums are needed.',
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', borderRadius: 4, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: 12 },
  ends: { borderColor: 'var(--primary)', fontWeight: 700 },
  parent: { background: 'var(--surface-muted, #e0f2fe)', borderColor: '#0ea5e9', color: '#0f172a' },
  current: { background: '#fde68a', borderColor: '#d97706', color: '#0f172a', fontWeight: 700 },
  pending: { background: 'transparent', color: 'var(--text-muted)', borderStyle: 'dashed' },
  empty: { background: 'transparent', color: 'var(--text-muted)', border: 'none' },
}

// Draws the triangle from one frame: finished rows, the row being built, the entry being set and its two parents.
// Entries not yet computed in the row being built are shown as "?".
function Triangle({ frame, total, label, markEnds = false }) {
  const { rows = [], currentRow = null, current = null, cell = null } = frame ?? {}
  const count = Math.max(total, rows.length, currentRow !== null ? currentRow + 1 : 0, 1)
  return <div aria-label={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, overflow: 'auto' }}>
    {Array.from({ length: count }, (_, r) => {
      const building = r === currentRow && current !== null
      const finished = rows[r] ?? null
      if (!finished && !building) {
        return <div key={r} style={{ display: 'flex', gap: 4, justifyContent: 'center', minHeight: 26 }}>
          <span style={{ ...CELL.base, ...CELL.empty }}>row {r + 1}</span>
        </div>
      }
      const values = finished ?? current
      return <div key={r} style={{ display: 'flex', gap: 4, justifyContent: 'center', minHeight: 26 }}>
        {values.map((value, c) => {
          const isEnd = c === 0 || c === r
          const isCurrent = building && c === cell
          const isParent = r === currentRow - 1 && cell !== null && (c === cell - 1 || c === cell)
          const isPending = building && !isEnd && (cell === null || c > cell)
          const style = {
            ...CELL.base,
            ...(markEnds && isEnd ? CELL.ends : null),
            ...(isParent ? CELL.parent : null),
            ...(isCurrent ? CELL.current : null),
            ...(isPending ? CELL.pending : null),
          }
          return <span key={c} style={style}>{isPending ? '?' : value}</span>
        })}
      </div>
    })}
  </div>
}

// Writes out the sum behind the entry on the current line, using only values from the frame.
function Equation({ frame }) {
  if (frame?.cell == null || frame.currentRow == null) return null
  const above = frame.rows[frame.currentRow - 1]
  const left = above[frame.cell - 1]
  const right = above[frame.cell]
  return <p>Entry {frame.cell} of row {frame.currentRow + 1}: <output>{left} + {right} = {frame.current[frame.cell]}</output></p>
}

// Narrates and draws one beat. A beat is { title, narration, frame? } from getLearningSteps.
export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const total = run?.input ?? 0

  if (IMPLEMENTATION_LINE[id]) {
    if (!beat?.frame) return <p>This step does not run for the current input.</p>
    return <>
      <p>{beat.narration}</p>
      <Triangle frame={beat.frame} total={total} label="Triangle built so far" />
      <Equation frame={beat.frame} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <>
      <p>Input here: <output>{total} row{total === 1 ? '' : 's'}</output></p>
      <Triangle frame={null} total={total} label="Empty triangle for this input" />
    </>}
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <Triangle frame={{ rows: run.result }} total={total} label="Finished triangle for this input" />}
  </>

  if (id === 'rule-ends-are-one') {
    const sample = buildTrace(5)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Triangle frame={{ rows: sample.result }} total={5} markEnds label="Sample triangle with ends marked" />
    </>
  }

  if (id === 'rule-interior-sum') {
    const sample = buildTrace(5)
    const frame = sample.frames.find(f => f.activeLine === 6 && f.currentRow === 3 && f.cell === 2)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Triangle frame={frame} total={5} label="Sample triangle with one sum" />
      <Equation frame={frame} />
    </>
  }

  if (id === 'edge-one-row') {
    const sample = buildTrace(1)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Triangle frame={{ rows: sample.result }} total={1} label="Triangle with one row" />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Returns the beats for one scene. Implementation scenes get one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const line = IMPLEMENTATION_LINE[scene.id]
  if (line) {
    return run.frames
      .filter(frame => frame.activeLine === line)
      .map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
