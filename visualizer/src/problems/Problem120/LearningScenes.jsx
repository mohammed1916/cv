// Scenes for the guided story. Every picture is drawn from frames of the same trace the code runs.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample inputs, written for this site. They are not copied from any statement.
const SAMPLE_TRIANGLE = [[5], [1, 8], [4, 6, 2], [9, 3, 7, 1]]

const EDGE_EXAMPLES = {
  'edge-single-row': [[9]],
  'edge-negative': [[-1], [6, -4], [3, 2, -5], [1, -2, 4, 0]],
  'edge-equal-routes': [[4], [1, 1], [1, 1, 1]],
}

// Implementation scenes map to the trace phase whose frames they show.
const IMPLEMENTATION_PHASE = {
  'impl-base': 'init',
  'impl-compare': 'compare',
  'impl-relax': 'update',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-base': 'Copy the bottom row into dp, because a bottom cell has no children below it.',
  'impl-compare': 'Compare the two children of the current cell, dp[j] and dp[j + 1].',
  'impl-relax': 'Store the cell value plus the smaller child into dp[j].',
  'impl-done': 'Return the top value of dp.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an array of rows. Row r holds r + 1 integers, so the first row has one value and the last row has as many values as there are rows. The output is one integer: the smallest sum along a path from the top cell to any bottom cell.',
  'expected-answer': 'A path starts at the top cell and goes down one row at a time. Each step moves to one of the two cells directly below it. The answer is the path with the smallest total.',
  'req-adjacent-children': 'From cell (r, c), the only allowed next cells are (r + 1, c) and (r + 1, c + 1). The picture shows one cell and its two children. Other cells in the row below cannot be reached from it in one step.',
  'edge-single-row': 'With a single row, the only path is that one cell, so the answer is its value. The loops never run, and dp[0] already holds the answer.',
  'edge-negative': 'Values can be negative, so the smaller child is not always the one with the smaller absolute value. The rule stays the same: take the smaller sum.',
  'edge-equal-routes': 'When two children tie, either one gives the same total, so the comparison may pick either side. The answer does not change.',
  'intuition-bottom-up': 'Going top-down, the best choice at the top depends on every path below it. Going bottom-up, the best total from a cell depends only on its two children, and those totals are known once the row below is finished.',
  'intuition-fold-row': 'Each pass folds one row into the row above it. After the pass, dp holds the best totals for that row. Folding repeats until only the top cell is left.',
  'alt-enumerate-paths': 'Trying every path is correct but slow. Every cell has two choices, so a triangle with n rows has 2 to the power n - 1 paths, and most of the work repeats the same subpaths.',
  'alt-top-down-memo': 'A memoised top-down search also works. It stores the best total for each cell the first time that cell is reached. It needs recursion or an explicit stack, and it fills the same table of cells that the bottom-up loop fills.',
  'chosen-strategy': 'The chosen method is bottom-up dynamic programming with one dp array. Each cell is handled once, so the time is O(n squared) for n rows. The space is O(n), because the array is overwritten in place.',
}

function traceFor(input) {
  return buildTrace(parseInput(input))
}

// Each beat carries the triangle it describes, so the picture never depends on the scene order.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_EXAMPLES[id]) {
    const trace = traceFor(EDGE_EXAMPLES[id])
    return [{ title: scene.title, narration: SCENE_TEXT[id], triangle: trace.input, trace }]
  }
  if (id === 'intuition-fold-row') {
    const trace = traceFor(SAMPLE_TRIANGLE)
    const lastOfRow = trace.frames.filter(frame => frame.phase === 'update' && frame.currentCol === frame.currentRow)
    return lastOfRow.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.message}`, triangle: trace.input, frame }))
  }
  if (SCENE_TEXT[id]) return [{ title: scene.title, narration: SCENE_TEXT[id] }]
  const phase = IMPLEMENTATION_PHASE[id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[id]} ${frame.message}`, triangle: run.input, frame }))
  }
  return []
}

const NODE = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 46, padding: '4px 6px',
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', textAlign: 'center',
}

const NODE_STATE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  base: { background: '#dbeafe', color: '#0f172a' },
  active: { background: 'var(--surface)', color: 'var(--text)', outline: '3px solid #2563eb', outlineOffset: 1 },
  chosen: { background: '#fbbf24', color: '#111827' },
  other: { background: '#e5e7eb', color: '#374151' },
  child: { background: '#bfdbfe', color: '#0f172a' },
  route: { background: '#86efac', color: '#14532d', borderColor: '#16a34a' },
}

const key = (r, c) => `${r},${c}`

// Which cells look like what, for one frame. The active cell is highlighted only when no route is shown.
function frameStates(frame, route = []) {
  const states = new Map()
  if (frame.comparing) {
    const { comparing } = frame
    const chosen = comparing.chosen === 0 ? comparing.left : comparing.right
    const other = comparing.chosen === 0 ? comparing.right : comparing.left
    states.set(key(chosen.row, chosen.col), 'chosen')
    states.set(key(other.row, other.col), 'other')
  }
  if (route.length) route.forEach(p => states.set(key(p.row, p.col), 'route'))
  else if (frame.currentRow >= 0 && frame.currentCol >= 0) states.set(key(frame.currentRow, frame.currentCol), 'active')
  return states
}

function Triangle({ triangle, states, label = 'Triangle' }) {
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    {triangle.map((row, r) => <div key={r} style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 6 }}>
      {row.map((value, c) => {
        const state = states.get(key(r, c)) ?? 'plain'
        return <span key={c} data-state={state} style={{ ...NODE, ...NODE_STATE[state] }}>
          <strong>{value}</strong>
          <small style={{ fontSize: '0.7em' }}>({r},{c})</small>
        </span>
      })}
    </div>)}
  </figure>
}

// The dp row. Cells left of the split already hold the new row; the rest still hold the row below.
function DpRow({ dp, filled = 0, pointers = [] }) {
  return <div aria-label="dp array" style={{ display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {dp.map((cost, index) => {
      const fresh = index < filled
      return <span key={index} data-filled={fresh} style={{
        ...NODE,
        background: fresh ? 'var(--primary)' : 'var(--surface)',
        color: fresh ? 'var(--on-primary, #fff)' : 'var(--text)',
        outline: pointers.includes(index) ? '3px solid #2563eb' : 'none',
      }}>
        <strong>{cost}</strong>
        <small style={{ fontSize: '0.7em' }}>dp[{index}]</small>
      </span>
    })}
  </div>
}

// One frame of the run: the triangle, the dp row and the comparison the code line makes.
function FrameView({ frame, triangle }) {
  const route = frame.highlightRoute ?? []
  const filled = frame.phase === 'update' ? frame.currentCol + 1 : frame.phase === 'compare' ? frame.currentCol : frame.phase === 'done' ? frame.dp.length : 0
  const pointers = frame.phase === 'compare' ? [frame.currentCol, frame.currentCol + 1] : frame.phase === 'update' ? [frame.currentCol] : []
  const states = frame.phase === 'init'
    ? new Map(triangle[triangle.length - 1].map((_, c) => [key(triangle.length - 1, c), 'base']))
    : frameStates(frame, route)
  return <>
    <Triangle triangle={triangle} states={states} label="Triangle with the current cell" />
    <DpRow dp={frame.dp} filled={filled} pointers={pointers} />
    <p>{frame.message}</p>
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
    {(frame.phase === 'compare' || frame.phase === 'update') && <p><small>Filled cells already hold row {frame.currentRow}. Plain cells still hold row {frame.currentRow + 1}.</small></p>}
  </>
}

function ResultLine({ trace }) {
  return <p>Minimum path sum for this triangle: <output>{trace.result}</output></p>
}

// A row of expected totals, shown as a table of counts for the alternatives.
function CountTable({ heading, rows, column }) {
  return <table>
    <caption>{heading}</caption>
    <thead><tr><th>Rows</th><th>{column}</th></tr></thead>
    <tbody>{rows.map(([n, count]) => <tr key={n}><td>{n}</td><td>{count}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const frame = beat?.frame

  if (frame) return <FrameView frame={frame} triangle={beat.triangle ?? run?.input ?? SAMPLE_TRIANGLE} />

  if (IMPLEMENTATION_PHASE[id]) {
    const frames = run ? run.frames.filter(item => item.phase === IMPLEMENTATION_PHASE[id]) : []
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((item, index) => <li key={index}>
      <FrameView frame={item} triangle={run.input} />
    </li>)}</ol>
  }

  if (EDGE_EXAMPLES[id]) {
    const trace = traceFor(EDGE_EXAMPLES[id])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Triangle triangle={trace.input} states={new Map()} label="Edge example triangle" />
      <ResultLine trace={trace} />
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') {
    const shown = run ?? traceFor(SAMPLE_TRIANGLE)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Triangle triangle={shown.input} states={new Map()} />
      <ResultLine trace={shown} />
    </>
  }

  if (id === 'req-adjacent-children') {
    const states = new Map([[key(1, 0), 'active'], [key(2, 0), 'child'], [key(2, 1), 'child']])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Triangle triangle={SAMPLE_TRIANGLE} states={states} />
      <p>From (1, 0) the only next cells are (2, 0) and (2, 1), so the code compares exactly those two.</p>
    </>
  }

  if (id === 'intuition-bottom-up') {
    const bottom = SAMPLE_TRIANGLE[SAMPLE_TRIANGLE.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Triangle triangle={SAMPLE_TRIANGLE} states={new Map(bottom.map((_, c) => [key(3, c), 'base']))} />
      <DpRow dp={bottom} />
      <p>The highlighted bottom row needs no work, so the fold starts one row above it.</p>
    </>
  }

  if (id === 'alt-enumerate-paths') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CountTable heading="Paths tried by brute force" column="Paths" rows={[1, 2, 3, 4, 5, 6].map(n => [n, 2 ** (n - 1)])} />
  </>

  if (id === 'alt-top-down-memo') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CountTable heading="Cells in the table" column="Cells" rows={[1, 2, 3, 4, 5, 6].map(n => [n, (n * (n + 1)) / 2])} />
  </>

  if (id === 'chosen-strategy') {
    const shown = run ?? traceFor(SAMPLE_TRIANGLE)
    const last = shown.frames[shown.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <DpRow dp={last.dp} filled={last.dp.length} pointers={[0]} />
      <p>One dp array of length n is enough: each row replaces the one below it.</p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
