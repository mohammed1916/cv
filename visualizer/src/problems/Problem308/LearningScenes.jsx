// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-rectangle-query', 'req-point-update', 'edge-single-cell', 'edge-single-row', 'edge-same-value', 'edge-negative-values'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-corners', 'intuition-lowbit-cover', 'intuition-delta'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-recompute', 'alt-prefix-rebuild'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-build', 'impl-climb', 'impl-prefix', 'impl-update', 'impl-query', 'impl-done'] },
]

// Authored sample inputs for the edge scenes. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-single-cell': { label: 'One cell', input: '{"matrix":[[7]],"operations":[{"type":"sumRegion","row1":0,"col1":0,"row2":0,"col2":0},{"type":"update","row":0,"col":0,"value":-2},{"type":"sumRegion","row1":0,"col1":0,"row2":0,"col2":0}]}' },
  'edge-single-row': { label: 'One row', input: '{"matrix":[[1,2,3,4]],"operations":[{"type":"sumRegion","row1":0,"col1":1,"row2":0,"col2":2},{"type":"update","row":0,"col":2,"value":0},{"type":"sumRegion","row1":0,"col1":0,"row2":0,"col2":3}]}' },
  'edge-same-value': { label: 'Update keeps the value', input: '{"matrix":[[2,4],[6,8]],"operations":[{"type":"update","row":1,"col":0,"value":6},{"type":"sumRegion","row1":0,"col1":0,"row2":1,"col2":1}]}' },
  'edge-negative-values': { label: 'Negative values', input: '{"matrix":[[-3,5,0],[2,-1,4]],"operations":[{"type":"sumRegion","row1":0,"col1":0,"row2":1,"col2":2},{"type":"update","row":0,"col":1,"value":-5},{"type":"sumRegion","row1":0,"col1":1,"row2":1,"col2":1}]}' },
}

// Sample run used when the current input has no frame for a scene.
const SAMPLE_INPUT = '{"matrix":[[3,0,1],[2,4,1],[0,5,2]],"operations":[{"type":"sumRegion","row1":0,"col1":0,"row2":1,"col2":1},{"type":"update","row":1,"col":1,"value":1},{"type":"sumRegion","row1":1,"col1":0,"row2":2,"col2":2}]}'

// Implementation scenes show the trace frames that match one phase of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-build': frame => frame.phase === 'build',
  'impl-climb': frame => frame.phase === 'climb',
  'impl-prefix': frame => frame.phase === 'prefix',
  'impl-update': frame => frame.phase === 'update',
  'impl-query': frame => frame.phase === 'query',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Copy the matrix and start with an all-zero tree, because no cell has been inserted yet.',
  'impl-build': 'Each original cell is inserted once through the same climbing routine used by updates. This fills the tree before any query runs.',
  'impl-climb': 'Each step adds the change to one tree cell that covers the position. The next tree cell is found by adding the lowest set bit to the index, first for rows and then for columns.',
  'impl-prefix': 'A prefix walk moves down by removing the lowest set bit, and adds each tree cell it visits into the running total.',
  'impl-update': 'The new value replaces the matrix cell, and only the difference from the old value is sent to the tree.',
  'impl-query': 'The rectangle is four corner prefix sums combined by inclusion-exclusion. The result is stored as the answer for this operation.',
  'impl-done': 'Every operation has been handled, so the answers are returned in their original order.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a rectangular matrix of integers and a list of operations. An update replaces one cell, and a sumRegion operation asks for the sum of a rectangle. The output is the list of sumRegion answers in the order the operations appear.',
  'expected-answer': 'Each sumRegion answer is the sum of every cell inside its rectangle at the moment that operation runs. Earlier updates must be visible to later queries. The answers are reported in the same order as the queries.',
  'req-rectangle-query': 'A rectangle is given by its top and bottom rows and its left and right columns, and all cells inside it are added. The highlighted cells below are the rectangle for the first query in this run. Only cells inside that box count toward the answer.',
  'req-point-update': 'An update changes one cell and the matrix must reflect that change for every later query. The cell being changed is highlighted, and the old and new values differ by the delta shown in the frame. Queries after the update see the new value.',
  'edge-single-cell': 'With one cell, every rectangle is that cell, so the query returns its value. After the update the query returns the new value. This case checks that the tree works when there is only one position.',
  'edge-single-row': 'A single row has no second row to combine, so the two-dimensional walk reduces to one dimension. The query covers a middle slice, and the later update changes only the last cell of that row. This case checks that empty row dimensions do not break the walk.',
  'edge-same-value': 'In this update the new value equals the old value, so the delta is zero. The tree is still updated with a zero change, and the later query returns the same sum as before. This case checks that a no-op update is harmless.',
  'edge-negative-values': 'Negative cells lower a sum, so the answer can be smaller than any single cell in the rectangle. The stored tree sums still add and subtract correctly, because the delta is a signed difference. This case checks that the sign of every change is kept.',
  'intuition-corners': 'A prefix sum covers the rectangle from the top left corner down to a given cell. Subtracting two prefixes removes the strips above and to the left, and adding back the overlap removes the corner that was removed twice. The frame shows the four corners used for the first query.',
  'intuition-lowbit-cover': 'Index 3 is covered by tree cells at positions 3, 4, and 8 in a row of length 8. Each step adds the lowest set bit, so the covered positions grow in a fixed pattern. This is why an update touches only a few cells, not the whole tree.',
  'intuition-delta': 'The tree stores sums, so changing a cell from its old value to a new value needs only the difference. Adding that difference through every covering tree cell keeps every stored block correct. The frame shows the old value, the new value, and the delta used.',
  'alt-recompute': 'The simplest method adds the rectangle cell by cell for every query. Each query costs time proportional to the area, so many large queries become slow. It is correct, and it is a useful check for the faster method.',
  'alt-prefix-rebuild': 'A two-dimensional prefix table answers each query in constant time. Each update, however, changes many prefix entries, so the table must be rebuilt, which costs time proportional to the matrix size. This is fast for queries and slow when updates are frequent.',
  'chosen-strategy': 'The tree answers a query in O(log m times log n) time and absorbs an update in the same time. Both costs are the balanced choice when queries and updates are mixed. The code uses this tree because neither operation has to scan the matrix.',
}

// Authored trace for an edge scene, or the sample run for the rest.
export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const STATE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  related: { background: 'var(--surface-2, #e0e7ff)', color: 'var(--text)', fontWeight: 700 },
  muted: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

// A grid of numbers. stateOf(row, column) returns one of the STATE keys for that cell.
function Grid({ label, rows, stateOf, rowOffset = 0, colOffset = 0 }) {
  if (!rows.length || !rows[0].length) return null
  return <table aria-label={label} style={{ borderCollapse: 'separate', borderSpacing: 3, margin: '8px 0' }}>
    <caption style={{ textAlign: 'left', fontSize: '0.85em' }}>{label}</caption>
    <tbody>
      {rows.map((row, r) => <tr key={r}>
        {row.map((value, c) => <td key={c} style={{ ...cellBase, ...STATE[stateOf(r, c)] }}>{value}</td>)}
      </tr>)}
    </tbody>
  </table>
}

const cellBase = { minWidth: 30, height: 30, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, padding: '2px 6px' }

// Matrix cells of one frame: the active cell is strongest, and the queried rectangle is marked related.
function matrixState(frame) {
  return (r, c) => {
    if (frame.activeCell && frame.activeCell.row === r && frame.activeCell.column === c) return 'active'
    if (frame.relatedCells?.some(cell => cell.row === r && cell.column === c)) return 'related'
    return 'plain'
  }
}

// Tree cells of one frame, shown 1-based without the unused row and column zero.
function treeState(frame) {
  return (r, c) => (frame.activeTree && frame.activeTree[0] === r + 1 && frame.activeTree[1] === c + 1 ? 'active' : 'plain')
}

const treeRows = frame => frame.tree.slice(1).map(row => row.slice(1))

function MatrixAndTree({ frame }) {
  return <>
    <Grid label="Matrix" rows={frame.values} stateOf={matrixState(frame)} />
    <Grid label="Two-dimensional tree (row and column 1 is the first cell)" rows={treeRows(frame)} stateOf={treeState(frame)} />
  </>
}

// Overview of one run: the final matrix and every answer.
function RunOverview({ run }) {
  const answers = run.result.length ? run.result.join(', ') : 'none'
  return <>
    <Grid label="Matrix at the start" rows={run.input.matrix} stateOf={() => 'plain'} />
    <p>Answers for the current input: <output>{answers}</output></p>
  </>
}

// Finds the first frame of a phase in the run. If the run has none, uses the sample run instead.
function pickFrame(run, phase) {
  const own = run.frames.find(frame => frame.phase === phase)
  if (own) return { frame: own, run }
  const sample = traceFor(SAMPLE_INPUT)
  return { frame: sample.frames.find(frame => frame.phase === phase), run: sample }
}

// Shows which tree cells cover one index: the index jumps by its lowest set bit until it passes the size.
function LowbitCover({ size = 8, start = 3 }) {
  const chain = []
  for (let i = start; i <= size; i += i & -i) chain.push(i)
  const cells = Array.from({ length: size }, (_, k) => k + 1)
  return <div aria-label="Lowest-bit cover" style={{ display: 'flex', gap: 4, margin: '8px 0' }}>
    {cells.map(index => <span key={index} style={{ ...cellBase, ...STATE[chain.includes(index) ? 'active' : 'plain'] }}>{index}</span>)}
    <small style={{ alignSelf: 'center' }}>covers from {start}: {chain.join(', ')}</small>
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <MatrixAndTree frame={frame} />
      <p>{frame.message}</p>
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) {
    const edge = traceFor(EDGE_EXAMPLES[id].input)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <RunOverview run={edge} />
    </>
  }

  if (id === 'req-rectangle-query') {
    const picked = pickFrame(run, 'query')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {picked.frame && <Grid label="Queried rectangle" rows={picked.frame.values} stateOf={matrixState(picked.frame)} />}
      {picked.frame && <p>{picked.frame.message}</p>}
    </>
  }

  if (id === 'req-point-update') {
    const picked = pickFrame(run, 'update')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {picked.frame && <Grid label="Matrix during the update" rows={picked.frame.values} stateOf={matrixState(picked.frame)} />}
      {picked.frame && <p>{picked.frame.message}</p>}
    </>
  }

  if (id === 'intuition-corners') {
    const picked = pickFrame(run, 'query')
    const corners = picked.run.frames.filter(frame => frame.phase === 'prefix' && frame.opIndex === picked.frame?.opIndex)
    const last = corners.length ? corners[corners.length - 1] : null
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {picked.frame && <Grid label="Queried rectangle" rows={picked.frame.values} stateOf={matrixState(picked.frame)} />}
      {last && <p>Last tree read in this query: {last.message}</p>}
      {picked.frame && <p>{picked.frame.message}</p>}
    </>
  }

  if (id === 'intuition-lowbit-cover') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LowbitCover />
  </>

  if (id === 'intuition-delta') {
    const picked = pickFrame(run, 'update')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {picked.frame && <p>{picked.frame.message}</p>}
      {picked.frame && <Grid label="Tree during the update" rows={treeRows(picked.frame)} stateOf={treeState(picked.frame)} />}
    </>
  }

  if (id === 'input-output' || id === 'expected-answer' || id.startsWith('alt-') || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RunOverview run={run} />
  </>

  return null
}
