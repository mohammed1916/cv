// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Scene ids and narration. Each scene shows one operation from the code, in order.
export const SCENE_TEXT = {
  'input-output': 'The input is a row index k from 0 to 33. The output is row k of Pascal\'s triangle as a list, with row 0 equal to [1]. Each row starts and ends with 1.',
  'req-row-rule': 'Each inner entry of a row is the sum of the two entries directly above it in the previous row. Only one row is kept in memory, so the goal is to turn row k − 1 into row k without a second copy.',
  'intuition-triangle': 'The triangle below shows the rows built so far. The highlighted row is the one the running list currently holds. Each new level needs one more slot than the level before it.',
  'intuition-right-to-left': 'Updating left to right would overwrite a value before the next cell needs it. Updating right to left means each cell still sees the old value of its left neighbour, so one list is enough.',
  'impl-start': 'Start with row 0, the single 1. The list is the running row and it is the only storage.',
  'impl-level': 'Append one slot at the right end for the new level. It starts as 0 and the update pass fills it in.',
  'impl-update': 'Each step of the inner loop adds the left neighbour to the current cell. The highlighted cell gets its new value, and the cell to its left still holds the old value.',
  'impl-done': 'The loop stops when the level reaches the requested index. The list then holds row k in order.',
  'edge-row-zero': 'Row 0 has no update pass at all. The loop does not run, so the list is returned as [1].',
  'edge-row-one': 'Row 1 runs one level with one update. The single new slot is filled from the 1 on its left, giving [1, 1].',
  'edge-left-to-right-wrong': 'With a left-to-right pass, row 2 goes wrong. Cell 1 becomes 1 + 1 = 2, then cell 2 adds that new 2 instead of the old 1, giving [1, 2, 2]. The right-to-left pass gives the correct [1, 2, 1].',
  'chosen-strategy': 'One list and one right-to-left pass per level give O(k²) time and O(k) extra space. Building the full table would use O(k²) space for the same answer.',
}

// Authored inputs for the edge scenes. Each one is an index, not a copy of any statement example.
const EDGE_INPUTS = { 'edge-row-zero': 0, 'edge-row-one': 1 }

const LEFT_TO_RIGHT_INPUT = 2

// Pascal rows built with a left-to-right pass, shown only to contrast with the real right-to-left pass.
function leftToRightSnapshots(rowIndex) {
  const row = [1]
  const steps = []
  for (let level = 1; level <= rowIndex; level++) {
    row.push(0)
    for (let j = 1; j <= level; j++) {
      row[j] += row[j - 1]
      steps.push({ cell: j, row: [...row] })
    }
  }
  return steps
}

function triangleRows(level) {
  const rows = [[1]]
  for (let k = 1; k <= level; k++) {
    const prev = rows[k - 1]
    rows.push(Array.from({ length: k + 1 }, (_, j) => (j === 0 || j === k ? 1 : prev[j - 1] + prev[j])))
  }
  return rows
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  updating: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  old: { background: 'var(--surface)', color: 'var(--text)', outline: '2px solid var(--primary)' },
  empty: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5 },
}

// The running list, with optional highlights for the cell being updated and the old left neighbour.
function RowStrip({ label, row, updating = -1, old = -1 }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {row.map((value, index) => {
      const state = index === updating ? 'updating' : index === old ? 'old' : 'kept'
      return <span key={index} style={{ ...CELL.base, ...CELL[state] }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{index === updating ? 'updating' : index === old ? 'left' : `[${index}]`}</small>
      </span>
    })}
  </div>
}

function Triangle({ level }) {
  const rows = triangleRows(Math.min(level, 12))
  return <table aria-label="Triangle so far" style={{ borderCollapse: 'collapse', margin: '0.5rem auto' }}>
    <tbody>{rows.map((row, k) => <tr key={k}>
      <th scope="row" style={{ color: 'var(--text)', paddingRight: '0.5rem', fontWeight: 400 }}>{k}</th>
      {row.map((value, j) => <td key={j} style={{ padding: '0.2rem 0.45rem', textAlign: 'center', color: k === level ? 'var(--primary)' : 'var(--text)', fontWeight: k === level ? 700 : 400 }}>{value}</td>)}
    </tr>)}</tbody>
  </table>
}

// Shows the first update of the run so the viewer sees the mechanic on a concrete row.
function UpdateFrames({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'update')
  if (!frames.length) return <p>This step does not run for the current input, because row 0 has no update pass.</p>
  return <ol>{frames.map((frame, index) => {
    const { row, cell, level } = frame.snapshot
    return <li key={index}>
      <p>Level {level}, cell {cell}.</p>
      <RowStrip label={`Row after level ${level}, cell ${cell}`} row={row} updating={cell} old={cell - 1} />
      <p>{frame.message}</p>
    </li>
  })}</ol>
}

function Outcome({ run }) {
  return <>
    <RowStrip label="Result row" row={run.result} />
    <p>Result for the current input: <output>{run.result.join(', ')}</output></p>
  </>
}

function EdgeExample({ input }) {
  const sample = buildTrace(input)
  return <section aria-label="Edge example">
    <p>Authored index <strong>{input}</strong>.</p>
    <RowStrip label="Edge row" row={sample.result} />
    <p>Result: <output>{sample.result.join(', ')}</output></p>
  </section>
}

function WrongOrderComparison() {
  const correct = buildTrace(LEFT_TO_RIGHT_INPUT).result
  const wrongSteps = leftToRightSnapshots(LEFT_TO_RIGHT_INPUT)
  const wrong = wrongSteps.at(-1).row
  return <>
    <p>Left-to-right pass for row {LEFT_TO_RIGHT_INPUT}:</p>
    {wrongSteps.map((step, index) => <RowStrip key={index} label={`Left-to-right step ${index + 1}`} row={step.row} updating={step.cell} old={step.cell - 1} />)}
    <p>Left-to-right gives <output>{wrong.join(', ')}</output>.</p>
    <p>Right-to-left gives <output>{correct.join(', ')}</output>, which is the correct row.</p>
  </>
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-level': frame => frame.phase === 'level',
  'impl-update': frame => frame.phase === 'update',
  'impl-done': frame => frame.phase === 'done',
}

// One beat per frame for implementation scenes, one beat for every other scene.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${frame.message} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <RowStrip label="Running row" row={frame.snapshot.row} updating={frame.phase === 'update' ? frame.snapshot.cell : -1} old={frame.phase === 'update' ? frame.snapshot.cell - 1 : -1} />
    </li>)}</ol>
  }

  if (id in EDGE_INPUTS) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample input={EDGE_INPUTS[id]} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-row-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RowStrip label="Row 2 from row 1" row={buildTrace(2).result} />
  </>

  if (id === 'intuition-triangle') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Triangle level={run.input} />
  </>

  if (id === 'intuition-right-to-left') return <>
    <p>{SCENE_TEXT[id]}</p>
    <UpdateFrames run={run} />
  </>

  if (id === 'edge-left-to-right-wrong') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WrongOrderComparison />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

export const SCENE_IDS = [
  'input-output', 'req-row-rule', 'intuition-triangle', 'intuition-right-to-left',
  'impl-start', 'impl-level', 'impl-update', 'impl-done',
  'edge-row-zero', 'edge-row-one', 'edge-left-to-right-wrong', 'chosen-strategy',
]
