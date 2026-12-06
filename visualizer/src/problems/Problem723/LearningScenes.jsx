// Guided-story scenes for Candy Crush. Every picture is a frame produced by buildTrace,
// so the board, the marked cells and the round counter match the solver exactly.
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What the simulation must produce' },
  { id: 'intuition-mark-first', title: 'Why every run is marked before anything is cleared' },
  { id: 'board-start', title: 'Copy the board' },
  { id: 'mark-runs', title: 'Mark every candy inside a run of three' },
  { id: 'clear-marked', title: 'Empty all marked cells at once' },
  { id: 'gravity-drop', title: 'Let the candies fall' },
  { id: 'done', title: 'No run is left: the board is stable' },
  { id: 'edge-already-stable', title: 'A board with no run finishes immediately' },
  { id: 'edge-shared-cell', title: 'A horizontal and a vertical run sharing a cell' },
  { id: 'edge-chain-reaction', title: 'A fall that creates a new run' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'The board is a grid of candy types, where 0 means an empty cell. Whenever three or more equal candies line up next to each other in a row or a column, they all disappear together. The candies above the gaps then slide straight down, which may line up new runs. We keep going until no run remains and return that settled board.',
  'intuition-mark-first': 'Reason first: two runs can overlap, for example a row run and a column run that share one corner candy. If we emptied the first run as soon as we saw it, the shared candy would already be gone when we checked the second run, and that run would be missed. So each round has two separate halves: first look at the whole board and only remember which cells belong to a run, then empty all remembered cells in one go. Gravity runs after that, and the next round scans the new layout.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-already-stable': { input: [[1, 2], [2, 1]], result: [[1, 2], [2, 1]], rounds: 0 },
  'edge-shared-cell': { input: [[4, 4, 4], [1, 4, 2], [3, 4, 1]], result: [[0, 0, 0], [1, 0, 2], [3, 0, 1]], rounds: 1 },
  'edge-chain-reaction': { input: [[2, 3], [1, 3], [1, 4], [1, 4], [2, 5], [2, 5]], result: [[0, 3], [0, 3], [0, 4], [0, 4], [0, 5], [0, 5]], rounds: 2 },
}

const EDGE_NOTES = {
  'edge-already-stable': 'No row or column holds three equal candies in a line, so the very first scan marks nothing and the board is returned unchanged.',
  'edge-shared-cell': 'The top row and the middle column are both runs of 4s and share the top-middle cell. That cell is marked once, so five cells are marked in total, and both runs vanish in the same round.',
  'edge-chain-reaction': 'Clearing the three 1s lets the top 2 fall onto the two 2s below it. That new column run did not exist before the fall, so a second round is needed to remove it.',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const countCandies = board => board.reduce((sum, row) => sum + row.filter(v => v !== 0).length, 0)

// Narration combines the trace's own reason (frame.why) with the board state the frame records.
function narrate(frame) {
  const left = countCandies(frame.board)
  switch (frame.phase) {
    case 'start': return `${frame.why} The board holds ${left} candies.`
    case 'mark': return `${frame.why} The highlighted cells are the ones that will disappear.`
    case 'clear': return `${frame.why} ${left} candies remain, some of them now floating above gaps.`
    case 'drop': return `${frame.why} After round ${frame.round}, ${left} candies are left.`
    case 'done': return `${frame.why} ${left} candies remain after ${frame.round} round${frame.round === 1 ? '' : 's'}.`
    default: return frame.why ?? frame.message
  }
}

function beatsFor(frames, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame, ...extra }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, result, rounds } = EDGE_CASES[id]
    const trace = buildTrace(input)
    const last = trace.frames.at(-1)
    if (JSON.stringify(trace.result) !== JSON.stringify(result) || last.round !== rounds) {
      throw new Error(`Edge scene ${id} expects ${JSON.stringify(result)} after ${rounds} rounds, solver gives ${JSON.stringify(trace.result)} after ${last.round}`)
    }
    const beats = beatsFor(trace.frames, title, { run: trace })
    beats[beats.length - 1].narration = `${beats[beats.length - 1].narration} ${EDGE_NOTES[id]}`
    return beats
  }
  const frames = run?.frames ?? []
  const pick = phase => beatsFor(frames.filter(f => f.phase === phase), title)
  switch (id) {
    case 'board-start': return pick('start')
    case 'mark-runs': return pick('mark')
    case 'clear-marked': return pick('clear')
    case 'gravity-drop': return pick('drop')
    case 'done': return pick('done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, title)
  }
}

function LoopCheck({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ frame }) {
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    <MatrixGrid label={`Board, round ${frame.round}`} matrix={frame.board}
      highlightedCells={frame.crushed.map(([row, col]) => ({ row, col }))} />
    <LoopCheck compare={frame.compare} />
    <p>Round <output>{frame.round}</output> · candies on the board <output>{countCandies(frame.board)}</output></p>
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored board so the case can be seen on its own.</em></p>}
      {beat.frame && <BeatPicture frame={beat.frame} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current board.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored board so the case can be seen on its own.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture frame={item.frame} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
