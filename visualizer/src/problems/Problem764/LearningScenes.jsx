// Guided-story scenes for Largest Plus Sign. Every picture reuses the normal-view MatrixGrid on a real frame from
// buildTrace, so the tried centre, the measured order, the blocking cell and the best so far match the solver exactly.
import { buildTrace } from './algorithm.js'
import MatrixGrid from '../../components/shared/MatrixGrid'

// Scene ids are declared here; storyGuide.json only lists phases.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are measuring' },
  { id: 'intuition-shortest-arm', title: 'Why the shortest arm decides the order' },
  { id: 'build-start', title: 'Mark the mines as zeros' },
  { id: 'build-measure', title: 'Grow the four arms from each centre' },
  { id: 'build-skip', title: 'A mine cannot be a centre' },
  { id: 'build-new-best', title: 'Keep the largest order seen' },
  { id: 'done', title: 'Return the best order' },
  { id: 'edge-edge-limit', title: 'The grid border also stops an arm' },
  { id: 'edge-single-open', title: 'One open cell is a plus of order 1' },
  { id: 'edge-all-mines', title: 'No open cell means order 0' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Picture a square grid where every cell holds a 1 except a few blocked cells, the mines, which hold 0. A plus of order k is a centre cell plus four straight arms going up, down, left and right, each reaching k - 1 cells beyond the centre, all of them 1s. We want the biggest order any plus in the grid can have, or 0 if every cell is a mine.',
  'intuition-shortest-arm': 'Reason first: a plus needs all four arms to be the same length, so it can only be as long as its shortest arm. This direct method therefore tries each cell as a centre and grows a radius one step at a time, checking the four cells at that distance together. The first step that would leave the grid or land on a mine ends the growth, and the radius reached so far is that centre\'s order. The answer is the largest order over all centres.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-edge-limit': { input: { n: 3, mines: [] }, answer: 2 },
  'edge-single-open': { input: { n: 1, mines: [] }, answer: 1 },
  'edge-all-mines': { input: { n: 2, mines: [[0, 0], [0, 1], [1, 0], [1, 1]] }, answer: 0 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`
const at = cell => `(${cell[0]}, ${cell[1]})`

// Cells of the plus of the given order centred at cell: the centre and order - 1 cells along each arm.
function plusCells(cell, order) {
  if (!cell || order < 1) return []
  const [r, c] = cell
  const cells = [{ row: r, col: c }]
  for (let k = 1; k < order; k++) cells.push({ row: r - k, col: c }, { row: r + k, col: c }, { row: r, col: c - k }, { row: r, col: c + k })
  return cells
}

// The cells the grow loop tested and rejected one step beyond the measured radius, using the frame's grid.
function blockers(frame) {
  if (frame.phase !== 'arm') return { edge: false, mines: [] }
  const [r, c] = frame.cell
  const n = frame.grid.length
  const k = frame.arm
  if (r - k < 0 || r + k >= n || c - k < 0 || c + k >= n) return { edge: true, mines: [] }
  const probes = [[r - k, c], [r + k, c], [r, c - k], [r, c + k]]
  return { edge: false, mines: probes.filter(([y, x]) => !frame.grid[y][x]) }
}

function previousBest(frame) {
  return frame.compare?.right?.value ?? frame.best
}

// Narration for one frame, built only from fields the trace records.
function narrate(frame) {
  switch (frame.phase) {
    case 'start': {
      const n = frame.grid.length
      const mines = frame.grid.flat().filter(v => !v).length
      const cells = mines === 0 ? 'no mines, so every cell is a 1.' : mines === n * n ? `${plural(mines, 'mine')}, so every cell is a 0.` : `${plural(mines, 'mine')}, drawn as 0. Every other cell is a 1.`
      return `The ${n} by ${n} grid has ${cells} The best order starts at 0, and we will try each cell in row order as a possible centre.`
    }
    case 'skip':
      return `${at(frame.cell)} holds a 0. Any plus centred here would include that 0, so this cell gives order 0 and the best stays ${frame.best}.`
    case 'arm': {
      const before = previousBest(frame)
      const { edge, mines } = blockers(frame)
      const stop = edge
        ? `one more step would run past the grid border`
        : `one more step reaches the mine${mines.length === 1 ? '' : 's'} at ${mines.map(at).join(', ')}`
      const verdict = frame.arm > before
        ? `That beats the previous best of ${before}, so ${at(frame.cell)} becomes the best centre with order ${frame.best}.`
        : `That does not beat the best of ${before}, so the best stays ${frame.best}.`
      return `From ${at(frame.cell)} the arms grew to radius ${frame.arm} and stopped because ${stop}. The highlighted plus has order ${frame.arm}. ${verdict}`
    }
    case 'done':
      return frame.best
        ? `Every cell has been tried. The largest plus found is centred at ${at(frame.bestCell)} with order ${frame.best}, so the answer is ${frame.result}.`
        : `Every cell has been tried and each one was a mine, so no plus exists and the answer is ${frame.result}.`
    default:
      return frame.message
  }
}

function toBeats(frames, keep, title) {
  return frames.filter(keep).map(frame => ({ title, narration: narrate(frame), frame }))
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
    return toBeats(trace.frames, () => true, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (!run?.input) return []
  switch (id) {
    case 'build-start': return toBeats(frames, f => f.phase === 'start', title)
    case 'build-measure': return toBeats(frames, f => f.phase === 'arm', title)
    case 'build-skip': return toBeats(frames, f => f.phase === 'skip', title)
    case 'build-new-best': return toBeats(frames, f => f.phase === 'arm' && f.arm > previousBest(f), title)
    case 'done': return toBeats(frames, f => f.phase === 'done', title)
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return toBeats(frames, () => true, title)
  }
}

function BeatView({ beat }) {
  const { frame } = beat
  const plus = frame.phase === 'done' ? plusCells(frame.bestCell, frame.best) : frame.phase === 'arm' ? plusCells(frame.cell, frame.arm) : []
  const { mines } = blockers(frame)
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <MatrixGrid label="Grid (1 = open, 0 = mine)" matrix={frame.grid}
      activeCell={frame.cell ? { row: frame.cell[0], col: frame.cell[1] } : null}
      highlightedCells={plus}
      dimmedCells={mines.map(([row, col]) => ({ row, col }))} />
    <p>
      {frame.phase === 'arm' && <>Order here: <output>{frame.arm}</output>; </>}
      Best order so far: <output>{frame.best}</output>{frame.bestCell ? ` at ${at(frame.bestCell)}` : ''}
    </p>
    <p style={{ fontSize: '0.85em' }}>Highlighted cells form the plus being measured; a dimmed cell is the mine that stopped the arms.</p>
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
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}
