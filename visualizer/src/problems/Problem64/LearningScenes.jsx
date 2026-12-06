// Scenes for the guided story. Every table picture is drawn from the frames of the same run the walkthrough uses.
import GridBoard from '../../components/shared/GridBoard'
import { buildTrace, parseInput } from './algorithm.js'

// Own authored inputs for the edge and rule scenes. They are not statement examples.
const SAMPLE_GRID = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]

const traceGrid = grid => {
  const parsed = parseInput(JSON.stringify({ grid }))
  return buildTrace(parsed)
}

const routeCost = (grid, moves) => {
  let r = 0
  let c = 0
  let total = grid[0][0]
  for (const move of moves) {
    if (move === 'R') c++
    else r++
    total += grid[r][c]
  }
  return total
}

const SCENE_TEXT = {
  'input-output': 'The input is a JSON object with a grid of non-negative costs. The output is one number: the smallest total cost of a route from the top-left cell to the bottom-right cell. Only right and down moves are allowed.',
  'expected-answer': 'The answer is the cheapest total over all right-and-down routes. Each route pays for every cell it enters, including the start and the destination.',
  'req-right-down': 'From each cell the route may go only right or down, so every route has the same number of moves and never turns back. In the sample grid below, the two routes give different totals, so the order of moves matters.',
  'req-costs-accumulate': 'Each cell is paid for once on the route. The total at any cell is its own cost plus the cheapest total of a cell that can lead into it, so the costs add up along the route rather than being compared alone.',
  'edge-single-cell': 'A one-cell grid has one route, which is the cell itself. Nothing is added, so the answer is that single cost. This checks that the table is not read outside its bounds.',
  'edge-first-row-column': 'The top row can be entered only from the left, and the left column only from above. Those cells have one predecessor each, so their costs accumulate along the row or column and never take a minimum.',
  'impl-init': 'Start the table as a copy of the cost grid. The copy is needed because each cell will be overwritten with its cheapest total, and the original costs are not used again.',
  'impl-first-row': 'Fill the top row from left to right. Each cell adds its own cost to the total of the cell on its left, which is already final.',
  'impl-first-column': 'Fill the left column from top to bottom. Each cell adds its own cost to the total of the cell above it, which is already final.',
  'impl-cheaper': 'For every other cell, the route can come from above or from the left. Add the cell cost to the smaller of those two totals.',
  'impl-done': 'The bottom-right cell has been filled, so its value is the cheapest total over all routes. The answer is read from that cell.',
  'intuition-table-order': 'A cell needs the totals above and to the left before it can be filled. Filling row by row, left to right, guarantees that both are already final when they are read.',
  'chosen-strategy': 'The table is filled once, with one comparison per interior cell. That is O(m × n) time. The table can be shrunk to one row, but the full table keeps the steps easy to follow.',
}

// Shows a grid of values. stateAt returns a class suffix (current, winner, loser, route, result) or null.
function Board({ label, grid, values, stateAt }) {
  const m = grid.length
  const n = grid[0].length
  return <div>
    <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>{label}</h4>
    <GridBoard
      label={label}
      rows={m}
      cols={n}
      cellAt={(r, c) => {
        const state = stateAt(r, c)
        return { className: state ? `lsc-${state}` : '', label: values[r][c], title: `${label} ${r}, ${c}` }
      }}
    />
  </div>
}

function Scene({ children }) {
  return <div className="lsc-scene" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    {children}
    <style>{`
      .lsc-scene .grid-board__cell.lsc-current{background:#dbeafe;border:2px solid #2563eb;font-weight:700;color:#0f172a}
      .lsc-scene .grid-board__cell.lsc-winner{background:#bbf7d0;font-weight:700;color:#0f172a}
      .lsc-scene .grid-board__cell.lsc-loser{background:#e5e7eb;color:#6b7280}
      .lsc-scene .grid-board__cell.lsc-route{background:#fde68a;font-weight:700;color:#0f172a}
      .lsc-scene .grid-board__cell.lsc-result{background:#86efac;font-weight:700;color:#0f172a}
      .lsc-scene .grid-board__cell.lsc-done{background:#f1f5f9;color:#0f172a}
    `}</style>
  </div>
}

// Table of cells filled so far. Cells not yet reached are shown as they are in the costs.
function FilledSoFar({ frame, grid }) {
  // Before the fill, every cell still holds its raw cost, so nothing is greyed out yet.
  const filled = (r, c) => frame.phase === 'done' || r < frame.r || (r === frame.r && c <= frame.c)
  return <Board label="Cheapest total so far" grid={grid} values={frame.dp} stateAt={(r, c) => {
    if (frame.r === r && frame.c === c) return 'current'
    if (frame.phase === 'init' || frame.r < 0) return null
    return filled(r, c) ? null : 'loser'
  }} />
}

// Scene for the input and the answer: the cost grid and the total read from the last cell.
function Outcome({ run }) {
  const grid = run.input.grid
  return <Scene>
    <Board label="Cost grid" grid={grid} values={grid} stateAt={(r, c) => (r === grid.length - 1 && c === grid[0].length - 1 ? 'result' : null)} />
    <p>Cheapest total for the current input: <output>{run.result}</output></p>
  </Scene>
}

// The two routes through the sample grid, shown on the grid with their totals.
function RouteExample() {
  const grid = SAMPLE_GRID
  const down = 'DDRR'
  const right = 'RRDD'
  const routeA = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]]
  const routeB = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]]
  const onRoute = (cells, r, c) => cells.some(([x, y]) => x === r && y === c)
  const stateA = (r, c) => (onRoute(routeA, r, c) ? 'route' : null)
  const stateB = (r, c) => (onRoute(routeB, r, c) ? 'winner' : null)
  return <Scene>
    <Board label="Route down, then right (sample)" grid={grid} values={grid} stateAt={stateA} />
    <Board label="Route right, then down (sample)" grid={grid} values={grid} stateAt={stateB} />
    <p>Totals: <output>{routeCost(grid, down)}</output> for the first route and <output>{routeCost(grid, right)}</output> for the second. Only the moves change, so the order matters.</p>
  </Scene>
}

// Step through every frame of one kind, showing the table and the cell operation.
function Steps({ run, phase, describe }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const grid = run.input.grid
  return <Scene>
    {frames.map((frame, index) => <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <FilledSoFar frame={frame} grid={grid} />
      <p>{describe(frame)}</p>
    </div>)}
  </Scene>
}

// The cheaper-predecessor operation: the two totals compared and the winner marked.
function CheaperChoice({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'fill')
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const grid = run.input.grid
  return <Scene>
    {frames.map((frame, index) => {
      const winnerAbove = frame.above <= frame.left
      const stateAt = (r, c) => {
        if (frame.r === r && frame.c === c) return 'current'
        if (r === frame.r - 1 && c === frame.c) return winnerAbove ? 'winner' : 'loser'
        if (r === frame.r && c === frame.c - 1) return winnerAbove ? 'loser' : 'winner'
        return null
      }
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Board label="Cheapest total so far" grid={grid} values={frame.dp} stateAt={stateAt} />
        <p>{frame.why}</p>
        <p><output>{frame.message}</output></p>
      </div>
    })}
  </Scene>
}

// Single cell and first row/column examples from own inputs.
function EdgeExample({ grid }) {
  const sample = traceGrid(grid)
  const last = sample.frames[sample.frames.length - 1]
  const m = grid.length
  const n = grid[0].length
  return <Scene>
    <Board label="Cheapest total for this example" grid={grid} values={last.dp} stateAt={(r, c) => (r === m - 1 && c === n - 1 ? 'result' : null)} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </Scene>
}

// Edge sample for the first row and column, with the accumulation shown in the table.
const EDGE_GRID = [[1, 2, 3], [4, 5, 6]]
const SINGLE_GRID = [[7]]

// Reads the frames of the run to produce the steps for the guided walkthrough.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  if (id === 'impl-init' || id === 'impl-first-row' || id === 'impl-first-column' || id === 'impl-cheaper' || id === 'impl-done') {
    const phase = { 'impl-init': 'init', 'impl-first-row': 'fill-row', 'impl-first-column': 'fill-col', 'impl-cheaper': 'fill', 'impl-done': 'done' }[id]
    return run.frames.filter(frame => frame.phase === phase).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'impl-init') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Steps run={run} phase="init" describe={frame => frame.message} />
  </>

  if (id === 'impl-first-row') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Steps run={run} phase="fill-row" describe={frame => `${frame.why} ${frame.message}`} />
  </>

  if (id === 'impl-first-column') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Steps run={run} phase="fill-col" describe={frame => `${frame.why} ${frame.message}`} />
  </>

  if (id === 'impl-cheaper') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CheaperChoice run={run} />
  </>

  if (id === 'impl-done') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Steps run={run} phase="done" describe={frame => frame.message} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-right-down') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RouteExample />
  </>

  if (id === 'req-costs-accumulate') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Steps run={run} phase="fill" describe={frame => frame.message} />
  </>

  if (id === 'edge-single-cell') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample grid={SINGLE_GRID} />
  </>

  if (id === 'edge-first-row-column') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample grid={EDGE_GRID} />
  </>

  if (id === 'intuition-table-order' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
