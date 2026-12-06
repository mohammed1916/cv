// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from an authored sample grid when a scene needs a case the current input may not contain.
import { buildTrace, parseInput } from './algorithm'

export const SCENE_TEXT = {
  'input-output': 'The input is an object with obstacleGrid, a rectangle of 0 (open) and 1 (blocked) values. The output is the number of right-and-down routes from the top-left cell to the bottom-right cell that never enter a blocked cell.',
  'expected-answer': 'Every route moves only right or down, so each cell can be reached only from the cell above it or the cell to its left. Blocked cells cannot be entered, so they contribute no routes to anything after them.',
  'req-blocked-cells': 'A blocked cell is marked 1 in the obstacle grid. No route may pass through it, so its route count is 0. That zero is what stops routes from continuing past the obstacle.',
  'req-start-end-blocked': 'If the start cell or the end cell is blocked, every route must pass through it, so no route exists. The answer is 0 and the table is never filled.',
  'edge-single-cell': 'A 1 by 1 grid has one cell that is both the start and the end. If it is open there is exactly one route, the empty route that stays put. If it is blocked the answer is 0.',
  'edge-blocked-end': 'In this sample the bottom-right cell is blocked. The code returns 0 at the first check, before any cell is filled.',
  'edge-walled-off': 'In this sample a barrier of blocked cells separates the start from the end. Both open cells on the far side hold 0 routes, so the destination ends with 0 even though it is open.',
  'edge-obstacle-middle': 'In this 3 by 3 sample the centre cell is blocked. The two routes that go through the centre are removed, and the other two routes around it remain, so the answer is 2.',
  'impl-start': 'Start by checking the two corner cells. If either is blocked the function returns 0. Otherwise the start cell is given one route, because one empty path begins there.',
  'impl-obstacle': 'Visit cells row by row. A blocked cell is forced to 0 and no further work is done for it, so it adds nothing to the cells after it.',
  'impl-fill': 'For an open cell, add the count above it and the count to its left. A missing neighbour outside the grid counts as 0.',
  'impl-done': 'After every cell has been visited, the bottom-right cell holds the number of routes that avoid all obstacles. That value is returned.',
  'intuition-two-sources': 'Every route into a cell arrives either from above or from the left, and those two groups do not overlap. Adding the two counts gives every route into the cell exactly once.',
  'intuition-zero-cuts': 'A blocked cell holds 0, so when a cell below or to its right reads it, nothing is added. The obstacle therefore cuts off every route through it without any special case later.',
  'chosen-strategy': 'The table is filled in row-major order, so both neighbours are ready before a cell is filled. It takes O(m × n) time for one pass, and the table can be reduced to a single row because each row only needs the row above it.',
}

// Authored sample grids. They are not taken from any statement.
const SAMPLES = {
  'edge-single-cell': '{"obstacleGrid": [[0]]}',
  'edge-blocked-end': '{"obstacleGrid": [[0, 0, 0], [0, 0, 0], [0, 0, 1]]}',
  'edge-walled-off': '{"obstacleGrid": [[0, 1, 0], [1, 1, 0], [0, 0, 0]]}',
  'edge-obstacle-middle': '{"obstacleGrid": [[0, 0, 0], [0, 1, 0], [0, 0, 0]]}',
  'req-start-end-blocked': '{"obstacleGrid": [[1, 0], [0, 0]]}',
  'req-blocked-cells': '{"obstacleGrid": [[0, 0, 0], [0, 1, 0], [0, 0, 0]]}',
  'intuition-two-sources': '{"obstacleGrid": [[0, 0, 0], [0, 0, 0]]}',
  'intuition-zero-cuts': '{"obstacleGrid": [[0, 1, 0], [0, 0, 0]]}',
}

const SAMPLE_CACHE = {}
function sampleRun(id) {
  if (!SAMPLE_CACHE[id]) SAMPLE_CACHE[id] = buildTrace(parseInput(SAMPLES[id]))
  return SAMPLE_CACHE[id]
}

const CELL = {
  base: { minWidth: 30, height: 30, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', padding: 0 },
  open: { background: 'var(--surface)', color: 'var(--text)' },
  blocked: { background: '#374151', color: '#f9fafb' },
  current: { background: '#dbeafe', color: '#0f172a', fontWeight: 700, outline: '2px solid #2563eb' },
  above: { background: '#fde68a', color: '#0f172a', fontWeight: 700 },
  left: { background: '#bbf7d0', color: '#0f172a', fontWeight: 700 },
  result: { background: '#86efac', color: '#0f172a', fontWeight: 700 },
}

// Draws a grid. cellState(r, c) returns the key of a CELL style and the text to show.
function Table({ label, rows, cols, cellState }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse', margin: '6px 0' }}>
    <tbody>
      {Array.from({ length: rows }, (_, r) => <tr key={r}>
        {Array.from({ length: cols }, (_, c) => {
          const { style, text, title } = cellState(r, c)
          return <td key={c} title={title} style={{ ...CELL.base, ...CELL[style] }}>{text}</td>
        })}
      </tr>)}
    </tbody>
  </table>
}

// Obstacle map on its own, so blocked cells are easy to see.
function ObstacleMap({ grid }) {
  return <Table label="Obstacle map" rows={grid.length} cols={grid[0].length} cellState={(r, c) => grid[r][c] === 1
    ? { style: 'blocked', text: '✕', title: 'Blocked' }
    : { style: 'open', text: '·', title: 'Open' }} />
}

// Route counts with the current cell, the cell above and the cell to its left highlighted.
function RouteTable({ run, frame, label = 'Route count table' }) {
  const grid = run.input.obstacleGrid
  const m = grid.length
  const n = grid[0].length
  const finalCell = frame.phase === 'done' || frame.phase === 'blocked-end'
  return <Table label={label} rows={m} cols={n} cellState={(r, c) => {
    const blocked = grid[r][c] === 1
    let style = blocked ? 'blocked' : 'open'
    if (!blocked && frame.phase === 'fill' && r === frame.r && c === frame.c) style = 'current'
    else if (!blocked && frame.phase === 'fill' && r === frame.r - 1 && c === frame.c) style = 'above'
    else if (!blocked && frame.phase === 'fill' && r === frame.r && c === frame.c - 1) style = 'left'
    else if (finalCell && r === m - 1 && c === n - 1) style = 'result'
    return { style, text: blocked ? '✕' : frame.dp[r][c], title: blocked ? `dp[${r}][${c}] blocked` : `dp[${r}][${c}] = ${frame.dp[r][c]}` }
  }} />
}

// The frames of a run that match one kind of decision, shown in order.
function FrameList({ run, filter, text }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{text} {frame.message}</p>
    <RouteTable run={run} frame={frame} label={`Route counts step ${index + 1}`} />
  </li>)}</ol>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <ObstacleMap grid={run.input.obstacleGrid} />
    <p>Result for the current input: <output>{run.result}</output></p>
    {last && <RouteTable run={run} frame={last} label="Final route counts" />}
  </>
}

function SampleOutcome({ id, caption }) {
  const sample = sampleRun(id)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Sample grid">
    {caption && <p><strong>{caption}</strong></p>}
    <ObstacleMap grid={sample.input.obstacleGrid} />
    <RouteTable run={sample} frame={last} label="Sample route counts" />
    <p>Result for this sample: <output>{sample.result}</output></p>
  </section>
}

function SampleStep({ id, filter, text }) {
  const sample = sampleRun(id)
  const frames = sample.frames.filter(filter)
  return <section aria-label="Sample steps">
    <ObstacleMap grid={sample.input.obstacleGrid} />
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{text} {frame.message}</p>
      <RouteTable run={sample} frame={frame} label={`Sample route counts step ${index + 1}`} />
    </li>)}</ol>
  </section>
}

const isInit = frame => frame.phase === 'init'
const isObstacle = frame => frame.phase === 'obstacle'
const isFill = frame => frame.phase === 'fill'
const isDone = frame => frame.phase === 'done'

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  return [{ title: scene.title, narration: text }]
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id]

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{text}</p>
    {run && <Outcome run={run} />}
  </>

  if (id === 'req-blocked-cells' || id === 'req-start-end-blocked' || id === 'intuition-zero-cuts') return <>
    <p>{text}</p>
    <SampleOutcome id={id} />
  </>

  if (id === 'intuition-two-sources') return <>
    <p>{text}</p>
    <SampleStep id={id} filter={isFill} text="Sum of the two sources:" />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{text}</p>
    <SampleOutcome id={id} />
  </>

  if (id === 'impl-start') return <>
    <p>{text}</p>
    {run ? <FrameList run={run} filter={isInit} text="Start:" /> : null}
  </>

  if (id === 'impl-obstacle') return <>
    <p>{text}</p>
    {run ? <FrameList run={run} filter={isObstacle} text="Blocked:" /> : null}
  </>

  if (id === 'impl-fill') return <>
    <p>{text}</p>
    {run ? <FrameList run={run} filter={isFill} text="Open:" /> : null}
  </>

  if (id === 'impl-done') return <>
    <p>{text}</p>
    {run ? <FrameList run={run} filter={isDone} text="Result:" /> : null}
  </>

  if (id === 'chosen-strategy') return <p>{text}</p>

  return text ? <p>{text}</p> : null
}
