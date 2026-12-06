// Scenes for the guided story. Every picture is drawn from the trace frames the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const IMPLEMENTATION_FILTERS = {
  'impl-init': frame => frame.phase === 'init',
  'impl-fill': frame => frame.phase === 'fill',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Start the table with 1 everywhere. The top row and the left column are the only cells with a single route, so they are already correct.',
  'impl-fill': 'Visit the remaining cells row by row. Add the count above the current cell to the count to its left, and store the sum in the current cell.',
  'impl-done': 'Every cell has been filled, so the bottom-right cell holds the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a grid size with m rows and n columns. The output is the number of routes from the top-left cell to the bottom-right cell when each move goes one cell right or one cell down.',
  'expected-answer': 'The answer is the value in the bottom-right cell once the table is complete. Every route ends there, so that single count covers all of them.',
  'req-moves': 'Only two moves are allowed: right or down. A route never goes up or left, so each cell can be reached only from the cell above it or the cell to its left.',
  'intuition-sum-two': 'The last move into any cell is either down from the cell above or right from the cell to the left. Those two groups of routes do not overlap, so their counts are simply added.',
  'edge-single-row': 'A grid with one row has only one route, because every move must go right. The table is all 1s and the nested loop never changes it.',
  'edge-square': 'In a 3 by 3 grid the counts grow toward the bottom-right corner. Checking this small square confirms that every interior cell adds both of its neighbours.',
  'alt-brute-enumerate': 'One alternative lists every route by recursion, trying right and down from each cell. It is correct, but the same cells are revisited many times, so the work grows much faster than the grid itself.',
  'alt-binomial': 'Another view counts move sequences directly. A route has a fixed number of right and down moves, and choosing which of them are down gives a binomial coefficient. It gives the same number, but the table shows each step.',
  'chosen-strategy': 'The table stores each cell count once and reuses it for the cells after it. Each cell costs one addition, so the time is O(m × n), and the table can later shrink to one row.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame, grid: run.input }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text, grid: run.input }] : []
}

const CELL = { minWidth: 38, height: 38, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }
const HIGHLIGHT = {
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  above: { background: '#fde68a', color: '#0f172a' },
  left: { background: '#bbf7d0', color: '#0f172a' },
  end: { background: '#86efac', color: '#0f172a', fontWeight: 700 },
}

// Draws the table as it stands in one frame: the current cell and the two cells it reads from.
function RouteTable({ frame, m, n }) {
  return <table aria-label={`Route counts for a ${m} by ${n} grid`} style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <tbody>
      {Array.from({ length: m }, (_, r) => <tr key={r}>
        {Array.from({ length: n }, (_, c) => {
          const current = r === frame.r && c === frame.c
          const above = frame.phase === 'fill' && r === frame.r - 1 && c === frame.c
          const left = frame.phase === 'fill' && r === frame.r && c === frame.c - 1
          const end = frame.phase === 'done' && r === m - 1 && c === n - 1
          const tag = r === 0 && c === 0 ? 'S' : r === m - 1 && c === n - 1 ? 'E' : ''
          const style = { ...CELL, ...(current && HIGHLIGHT.current), ...(above && HIGHLIGHT.above), ...(left && HIGHLIGHT.left), ...(end && HIGHLIGHT.end) }
          return <td key={c} style={style}>
            {frame.dp[r][c]}{tag && <small style={{ marginLeft: 4 }}>{tag}</small>}
          </td>
        })}
      </tr>)}
    </tbody>
  </table>
}

// Shows the sum for the current cell, using the values stored in the frame.
function SumLine({ frame }) {
  if (frame.phase !== 'fill') return null
  return <p role="status"><output>{frame.above} (above) + {frame.left} (left) = {frame.value}</output></p>
}

// Chooses the frame to draw. If the run has no matching frame, such as a single row, uses an authored sample.
function frameFor(run, beat, test, fallbackInput) {
  if (beat?.frame) return { frame: beat.frame, grid: beat.grid ?? run.input }
  const own = run.frames.find(test)
  if (own) return { frame: own, grid: run.input }
  const sample = buildTrace(parseInput(fallbackInput))
  return { frame: sample.frames.find(test), grid: sample.input }
}

// Authored sample runs for the edge and comparison scenes. Each one is checked by the solver tests.
const EDGE_EXAMPLES = {
  'edge-single-row': { input: '{"m":1,"n":5}', label: 'One row of five cells' },
  'edge-square': { input: '{"m":3,"n":3}', label: 'A 3 by 3 grid' },
}

function Edge({ id }) {
  const example = EDGE_EXAMPLES[id]
  const sample = buildTrace(parseInput(example.input))
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <RouteTable frame={last} m={sample.input.m} n={sample.input.n} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

function binomial(total, choose) {
  let value = 1n
  for (let i = 1; i <= choose; i++) value = (value * BigInt(total - choose + i)) / BigInt(i)
  return value.toString()
}

// Checks the combinatorial view against the table for the same sample grid.
function Binomial() {
  const sample = buildTrace(parseInput('{"m":3,"n":3}'))
  const total = sample.input.m + sample.input.n - 2
  return <p>For a 3 by 3 grid, the count is C({total}, {sample.input.m - 1}) = <output>{binomial(total, sample.input.m - 1)}</output>, which matches the table result <output>{sample.result}</output>.</p>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const { frame, grid } = frameFor(run, beat, IMPLEMENTATION_FILTERS[id], '{"m":3,"n":3}')
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <RouteTable frame={frame} m={grid.m} n={grid.n} />
      <SumLine frame={frame} />
      <p>{frame.message}</p>
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <Edge id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') {
    const { frame, grid } = frameFor(run, null, f => f.phase === 'done', '{"m":3,"n":3}')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <RouteTable frame={frame} m={grid.m} n={grid.n} />
      <p>Result for the current input: <output>{run.result}</output></p>
    </>
  }

  if (id === 'alt-binomial') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Binomial />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
