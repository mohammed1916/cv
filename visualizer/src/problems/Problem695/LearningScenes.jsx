// Guided-story scenes for Max Area of Island. Every picture is drawn from a frame of buildTrace,
// so the highlighted cell, the island labels, the live search path and the best area match the solver.
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json lists no scene ids, so they are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are measuring' },
  { id: 'intuition-flood', title: 'One search per island' },
  { id: 'build-scan', title: 'Scan each cell' },
  { id: 'build-start', title: 'A new island begins' },
  { id: 'build-visit', title: 'The search spreads across the island' },
  { id: 'build-record', title: 'Compare the island with the best so far' },
  { id: 'done', title: 'Return the largest area' },
  { id: 'edge-no-land', title: 'A grid with only water' },
  { id: 'edge-diagonal', title: 'Diagonal neighbours do not join' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'The grid is a map: 1 marks land and 0 marks water. Land cells that share a side belong to the same island. We want the size, in cells, of the biggest island, or 0 if there is no land at all.',
  'intuition-flood': 'Reason first: an island is a connected group, so once we stand on any one of its cells, a depth-first search that steps up, down, left and right through land reaches exactly that island and nothing else. Marking cells as visited means each island is searched once, and the scan never starts a second search inside the same island.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-no-land': { input: [[0, 0, 0], [0, 0, 0]], answer: 0 },
  'edge-diagonal': { input: [[1, 0, 1], [0, 1, 0]], answer: 1 },
}

const PHASE_BY_SCENE = {
  'build-scan': 'scan',
  'build-start': 'start',
  'build-visit': 'visit',
  'build-record': 'record',
  done: 'done',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const at = cell => `row ${cell[0]}, column ${cell[1]}`

// Narration for one frame, built only from fields the trace records.
function narrate(frame, grid) {
  const cols = grid[0].length
  switch (frame.phase) {
    case 'init':
      return `The best area starts at 0 and no cell has been visited yet. The scan will go row by row, left to right.`
    case 'scan': {
      const [r, c] = frame.cell
      const value = grid[r][c]
      if (value === 0) return `At ${at(frame.cell)} there is water, so nothing can start here and the scan moves on.`
      if (frame.ids[r * cols + c] !== -1) return `At ${at(frame.cell)} there is land, but it already belongs to island ${frame.ids[r * cols + c]}. Counting it again would double-count, so the scan skips it.`
      return `At ${at(frame.cell)} there is land that no search has reached yet, so it must be part of an island we have not measured.`
    }
    case 'start':
      return `Island ${frame.islandId} is opened at ${at(frame.cell)}. Its count starts at 0 and the depth-first search begins from this cell.`
    case 'visit': {
      const depth = frame.path.length
      return `The search steps onto ${at(frame.cell)}, marks it visited and adds one, so island ${frame.islandId} now has ${frame.areas[frame.islandId]} cell(s). The search path is ${depth} cell(s) deep; from here it tries down, up, right and left, and any water, edge or visited neighbour simply contributes 0.`
    }
    case 'record': {
      const area = frame.compare.left.value
      const before = frame.compare.right.value
      return area > before
        ? `Every neighbour has been tried, so island ${frame.islandId} is complete with ${area} cell(s). That beats the previous best of ${before}, so the best becomes ${frame.maxArea}.`
        : `Every neighbour has been tried, so island ${frame.islandId} is complete with ${area} cell(s). That does not beat the best of ${before}, so the best stays ${frame.maxArea}.`
    }
    case 'done':
      return `The scan has passed every cell and found ${frame.areas.length} island(s)${frame.areas.length ? ` with sizes ${frame.areas.join(', ')}` : ''}. The answer is the largest: ${frame.maxArea}.`
    default:
      return frame.message
  }
}

function toBeats(frames, title, grid) {
  return frames.map(frame => ({ title, narration: narrate(frame, grid), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    const keep = trace.frames.filter(f => f.phase !== 'scan' || input[f.cell[0]][f.cell[1]] === 1)
    return toBeats(keep, title, input).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const grid = run?.input
  if (!grid) return []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(frames.filter(f => f.phase === phase), title, grid)
  // Unknown scene id: show the whole run so the scene is never empty.
  return toBeats(frames, title, grid)
}

const ISLAND_COLORS = ['#2e7d32', '#1565c0', '#ad1457', '#ef6c00', '#6a1b9a', '#00838f', '#558b2f', '#4e342e']

function GridPicture({ grid, frame }) {
  const rows = grid.length
  const cols = grid[0].length
  const size = Math.max(14, Math.min(36, Math.floor(360 / Math.max(rows, cols))))
  const onPath = new Set((frame?.path ?? []).map(([r, c]) => r * cols + c))
  const width = cols * size + 2
  const height = rows * size + 2
  return <svg role="img" aria-label="Grid with land, water, labelled islands and the current cell" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {grid.map((row, r) => row.map((value, c) => {
      const key = r * cols + c
      const island = frame ? frame.ids[key] : -1
      const active = frame?.cell && frame.cell[0] === r && frame.cell[1] === c
      const fill = island >= 0 ? ISLAND_COLORS[island % ISLAND_COLORS.length] : value === 1 ? '#c8b98a' : '#bbdefb'
      return <g key={key}>
        <rect x={1 + c * size} y={1 + r * size} width={size} height={size} fill={fill}
          stroke={active ? 'var(--primary, #6d28d9)' : onPath.has(key) ? '#fdd835' : 'rgba(0,0,0,0.25)'}
          strokeWidth={active ? 3 : onPath.has(key) ? 2.5 : 1} />
        {island >= 0 && size >= 20 && <text x={1 + c * size + size / 2} y={1 + r * size + size / 2 + 4} textAnchor="middle" fontSize="11" fill="#fff">{island}</text>}
      </g>
    }))}
  </svg>
}

function BeatView({ beat, grid }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <GridPicture grid={grid} frame={frame} />
    <p>
      Island sizes: {frame.areas.length ? frame.areas.map((a, i) => `#${i}: ${a}`).join(', ') : 'none yet'}; best so far <output>{frame.maxArea}</output>
      {frame.path.length > 0 && <> ; search path {frame.path.map(([r, c]) => `(${r},${c})`).join(' → ')}</>}
    </p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored grid so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} grid={(beat.run ?? run).input} />)}</ol>
  </>
}
