// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene list for this problem. Each scene is one code step, or one edge case with its own authored grid.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'impl-start', title: 'Start the count' },
  { id: 'impl-visit', title: 'Visit each cell' },
  { id: 'impl-add', title: 'Land adds four sides' },
  { id: 'impl-up', title: 'Check the cell above' },
  { id: 'impl-left', title: 'Check the cell to the left' },
  { id: 'impl-done', title: 'Return the total' },
  { id: 'edge-single-cell', title: 'One land cell' },
  { id: 'edge-row-of-three', title: 'A row of three' },
  { id: 'edge-solid-block', title: 'A solid two by two block' },
  { id: 'edge-water-border', title: 'Island surrounded by water' },
]

// Authored edge grids. These are independent examples, not copies of any statement example.
export const edgeExamples = [
  { sceneId: 'edge-single-cell', label: 'One land cell', grid: [[1]] },
  { sceneId: 'edge-row-of-three', label: 'Three land cells in a row', grid: [[1, 1, 1]] },
  { sceneId: 'edge-solid-block', label: 'Solid two by two block', grid: [[1, 1], [1, 1]] },
  { sceneId: 'edge-water-border', label: 'Single cell with water around it', grid: [[0, 0, 0], [0, 1, 0], [0, 0, 0]] },
]

// Which trace frames each implementation scene shows.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start' || frame.phase === 'init',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-add': frame => frame.phase === 'add',
  'impl-up': frame => frame.phase === 'up',
  'impl-left': frame => frame.phase === 'left',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with a perimeter of 0, because no land has been counted yet.',
  'impl-visit': 'Scan the grid one cell at a time, row by row. Only a land cell can add to the perimeter.',
  'impl-add': 'A land cell starts with four open sides, so the total goes up by 4.',
  'impl-up': 'If the cell above is land, the side they share is not on the perimeter. Both cells counted it, so remove 2.',
  'impl-left': 'If the cell to the left is land, the side they share is not on the perimeter. Remove 2 for it.',
  'impl-done': 'Every cell has been scanned, so the running total is the island perimeter.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a grid of 0 and 1, where 1 is land and 0 is water. The output is one number: the perimeter of the single island. Every side of a land cell that faces water or the edge of the grid counts once.',
  'expected-answer': 'Each land side that faces water or the grid edge adds 1 to the answer. A side shared by two neighbouring land cells is counted by both cells, so it is removed twice.',
  'impl-check': 'Each cell is either land, which changes the count, or water, which does nothing.',
  'edge-single-cell': 'A single land cell has four sides, and all of them face water or the grid edge. The answer is 4, and no neighbour removes anything.',
  'edge-row-of-three': 'Three land cells in a row share two sides. Twelve sides are added, and each shared side removes 2, so the answer is 12 minus 4, which is 8.',
  'edge-solid-block': 'In a solid two by two block, four sides are shared. Sixteen sides are added and 8 are removed, so the answer is 8.',
  'edge-water-border': 'The land cell sits in the middle of water, so none of its sides are shared. Its four sides all stay, and the answer is 4.',
  'chosen-strategy': 'The code visits every cell once and does constant work per cell. It needs O(rows x cols) time and O(1) extra space.',
}

// Narration for each scene. Frame-based scenes add the frame message to the step text.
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

function traceFor(grid) {
  return buildTrace(parseInput(JSON.stringify(grid)))
}

// The grid with the scan position, the visited cells and an optional neighbour that the current step compares.
function GridView({ grid, frame, neighbour }) {
  const hasCell = frame.r !== null && frame.r !== undefined
  const done = frame.phase === 'done'
  const cols = grid[0].length
  return <div role="grid" aria-label="Island grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 34px)`, gap: 3, width: 'max-content', margin: '8px 0' }}>
    {grid.flatMap((row, r) => row.map((value, c) => {
      const current = hasCell && r === frame.r && c === frame.c
      const visited = done || (hasCell && (r < frame.r || (r === frame.r && c <= frame.c)))
      const isNeighbour = neighbour && neighbour.r === r && neighbour.c === c
      const land = value === 1
      const style = {
        width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'monospace', fontWeight: 700, borderRadius: 6, boxSizing: 'border-box',
        border: current || isNeighbour ? '3px solid #eab308' : '1px solid var(--border)',
        background: land ? '#10b981' : 'var(--surface)',
        color: land ? '#fff' : 'var(--text)',
        opacity: visited || current ? 1 : 0.5,
      }
      return <div key={`${r}-${c}`} role="gridcell" style={style} aria-label={`row ${r}, column ${c}, ${land ? 'land' : 'water'}`}>
        {land ? 'L' : ''}
      </div>
    }))}
  </div>
}

// One frame of the run: the grid at that moment, the neighbour being checked, and the running total.
function FrameCard({ grid, frame }) {
  let neighbour = null
  if (frame.phase === 'up' && frame.r > 0) neighbour = { r: frame.r - 1, c: frame.c }
  if (frame.phase === 'left' && frame.c > 0) neighbour = { r: frame.r, c: frame.c - 1 }
  return <figure style={{ margin: 0 }}>
    <GridView grid={grid} frame={frame} neighbour={neighbour} />
    <p><strong>Perimeter so far: <output>{frame.perimeter}</output></strong></p>
    <p>{frame.message}</p>
  </figure>
}

function FrameList({ grid, frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <div style={{ maxHeight: 360, overflow: 'auto' }}>
    <ol>{frames.map((frame, index) => <li key={index}><FrameCard grid={grid} frame={frame} /></li>)}</ol>
  </div>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.grid)
  const final = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <FrameCard grid={example.grid} frame={final} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const grid = run?.input

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameList grid={grid} frames={frames} />
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') {
    const final = run.frames[run.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameCard grid={grid} frame={final} />
      <p>Result for the current input: <output>{run.result}</output></p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
