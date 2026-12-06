// Guided-story scenes for Toeplitz Matrix. Every picture reuses the normal-view MatrixGrid on a real frame
// from buildTrace, so the highlighted pair and comparison match the solver exactly.
import { buildTrace } from './algorithm.js'
import MatrixGrid from '../../components/shared/MatrixGrid'

// Scene ids are declared here; storyGuide.json only lists phases.
export const SCENES = [
  { id: 'problem-goal', title: 'What we must decide' },
  { id: 'intuition-neighbour', title: 'Why one neighbour per cell is enough' },
  { id: 'build-start', title: 'Skip the first row and column' },
  { id: 'build-iteration', title: 'Compare each cell with its upper-left neighbour' },
  { id: 'done', title: 'Return true, or stop at the first mismatch' },
  { id: 'edge-late', title: 'A mismatch near the bottom-right corner' },
  { id: 'edge-row', title: 'A single row' },
  { id: 'edge-column', title: 'A single column' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We receive a rectangular grid of numbers. Picture every slanted line that runs from upper-left to lower-right through the grid. The question is whether each of those lines carries a single repeated value from one end to the other. We answer true or false.',
  'intuition-neighbour': 'Reason first: a slanted line is a chain of cells, each sitting one step down and one step right of the previous one. If every link in that chain joins two equal values, the whole line is equal. So instead of walking whole lines, it is enough to compare each cell with the cell just up and to its left. Cells in the top row or left column have no such neighbour; they only start lines.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-late': { input: [[4, 8, 2], [6, 4, 8], [5, 6, 3]], answer: false },
  'edge-row': { input: [[3, 1, 4, 1, 5]], answer: true },
  'edge-column': { input: [[2], [7], [1]], answer: true },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration built only from fields the trace frame records.
function narrate(frame, matrix) {
  const rows = matrix?.length ?? 0
  const cols = matrix?.[0]?.length ?? 0
  switch (frame.phase) {
    case 'start':
      return rows < 2 || cols < 2
        ? `This grid is ${rows} by ${cols}. With only one row or one column, no cell has an upper-left neighbour, so every slanted line holds a single cell and the loops will have nothing to compare.`
        : `This grid is ${rows} by ${cols}. The loops start at row 1 and column 1, because cells in row 0 or column 0 have nothing up and to the left. That leaves ${(rows - 1) * (cols - 1)} pair(s) to check.`
    case 'check': {
      const [r, c] = frame.cell
      const { left, right } = frame.compare
      return `Cell (${r}, ${c}) holds ${left.value} and its upper-left neighbour (${r - 1}, ${c - 1}) holds ${right.value}. They agree, so this link of the slanted line is consistent and the scan moves on.`
    }
    case 'fail': {
      const [r, c] = frame.cell
      const { left, right } = frame.compare
      return `Cell (${r}, ${c}) holds ${left.value}, but its upper-left neighbour (${r - 1}, ${c - 1}) holds ${right.value}. One slanted line now has two different values, so the answer is false and no further cells need to be looked at.`
    }
    case 'done':
      return 'Every pair agreed, so both loops finished without an early exit. Each slanted line is a chain of agreeing pairs, which means each line is constant, and the function returns true.'
    default:
      return frame.why ?? frame.message
  }
}

function beatsFor(frames, title, matrix) {
  return frames.map(frame => ({ title, narration: narrate(frame, matrix), frame }))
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
    return beatsFor(trace.frames, title, trace.input).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const matrix = run?.input
  if (id === 'build-start') return beatsFor(frames.filter(f => f.phase === 'start'), title, matrix)
  if (id === 'build-iteration') return beatsFor(frames.filter(f => f.phase === 'check'), title, matrix)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'fail' || f.phase === 'done'), title, matrix)
  // Unknown scene id: show the whole scan so the scene is never empty.
  return beatsFor(frames, title, matrix)
}

function BeatView({ beat, run }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <MatrixGrid label="Matrix (compared pair highlighted)" matrix={run.input}
      activeCell={frame.cell ? { row: frame.cell[0], col: frame.cell[1] } : null}
      highlightedCells={frame.pair ? frame.pair.map(([row, col]) => ({ row, col })) : []} />
    {frame.compare && <p>Comparison: {frame.compare.left.label} = {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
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
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={beat.run ?? run} />)}</ol>
  </>
}
