// Guided-story scenes for Number Of Corner Rectangles. Every picture is a frame produced by buildTrace,
// so the chosen row pair, the shared columns, the per-pair addition and the running total match the solver.
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json lists generic phases (start/inspect/update/done) that do not match the
// trace phases (start/pair/done), so the scene ids used here are declared and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What counts as a corner rectangle' },
  { id: 'intuition-row-pairs', title: 'Why fixing two rows is enough' },
  { id: 'build-start', title: 'Start with a total of zero' },
  { id: 'pair-adds', title: 'A row pair with two or more shared columns' },
  { id: 'pair-empty', title: 'A row pair that adds nothing' },
  { id: 'done', title: 'Return the total' },
  { id: 'edge-single-row', title: 'One row cannot close a rectangle' },
  { id: 'edge-full-grid', title: 'A grid full of ones' },
  { id: 'edge-diagonal', title: 'One 1 per row gives no corners' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'The grid holds only 0s and 1s. We want to know how many rectangles, with sides parallel to the grid edges, have a 1 sitting on each of their four corners. Only the corners matter; the cells inside or along the edges can be anything. A rectangle needs two different rows and two different columns.',
  'intuition-row-pairs': 'Reason first: a rectangle is exactly a choice of a top row, a bottom row, a left column and a right column. Fix the two rows. A column can serve as a side only if both rows hold a 1 there, so call those the shared columns. Any two shared columns finish a rectangle, so k shared columns give k choose 2 = k(k-1)/2 rectangles. Summing that over every pair of rows counts every rectangle exactly once.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-single-row': { input: [[1, 1, 1, 1]], answer: 0 },
  'edge-full-grid': { input: [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]], answer: 18 },
  'edge-diagonal': { input: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], answer: 0 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// Narration is built from the numbers each frame records.
function narrate(frame, run) {
  const grid = run?.input ?? []
  const rows = grid.length
  const cols = grid[0]?.length ?? 0
  switch (frame.phase) {
    case 'start':
      return rows < 2
        ? `The grid has only ${plural(rows, 'row')}, so there is no pair of rows to try and the total stays 0.`
        : `The grid has ${plural(rows, 'row')} and ${plural(cols, 'column')}, so there are ${rows * (rows - 1) / 2} row pairs to check. The total starts at 0.`
    case 'pair': {
      const [r1, r2] = frame.rows
      const k = frame.shared.length
      const before = frame.total - frame.added
      if (k < 2) {
        return `Rows ${r1} and ${r2} share ${plural(k, 'column')} holding a 1${k ? ` (column ${frame.shared[0]})` : ''}. A rectangle needs two such columns, so this pair adds 0 and the total stays ${frame.total}.`
      }
      return `Rows ${r1} and ${r2} both hold a 1 in columns ${frame.shared.join(', ')}. Picking any 2 of these ${k} columns closes a rectangle: ${k} x ${k - 1} / 2 = ${frame.added}. The total grows from ${before} to ${frame.total}.`
    }
    case 'done':
      return `Every row pair has been checked, so the loops end. The sum of all per-pair counts is ${frame.result}, and that is the answer.`
    default:
      return frame.message
  }
}

function beatsFor(frames, run, title, extra = {}) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame, ...extra }))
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
    return beatsFor(trace.frames, trace, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), run, title)
  switch (id) {
    case 'build-start': return pick(f => f.phase === 'start')
    case 'pair-adds': return pick(f => f.phase === 'pair' && f.shared.length >= 2)
    case 'pair-empty': return pick(f => f.phase === 'pair' && f.shared.length < 2)
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the whole run so the scene is never empty.
    default: return beatsFor(frames, run, title)
  }
}

function PairCompare({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const source = beat.run ?? run
  const grid = source?.input ?? []
  const rows = frame.rows ?? []
  // Corners of every rectangle this pair contributes: the shared columns on both chosen rows.
  const highlightedCells = rows.flatMap(r => frame.shared.map(c => ({ row: r, col: c })))
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    <MatrixGrid label="Grid (shared 1s on the chosen row pair)" matrix={grid}
      highlightedCells={highlightedCells} activeCell={null} />
    <table aria-label="Row pair counts">
      <tbody>
        <tr><th scope="row">Row pair</th><td>{frame.rows ? `${rows[0]} and ${rows[1]}` : '–'}</td></tr>
        <tr><th scope="row">Shared columns</th><td>{frame.rows ? (frame.shared.join(', ') || 'none') : '–'}</td></tr>
        <tr><th scope="row">Added by this pair</th><td>{frame.added ?? '–'}</td></tr>
        <tr><th scope="row">Total</th><td>{frame.total}</td></tr>
      </tbody>
    </table>
    <PairCompare compare={frame.compare} />
  </figure>
}

function gridText(grid) {
  return grid.map(row => `[${row.join(', ')}]`).join(', ')
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored grid so the case can be seen on its own: {gridText(beat.run.input)}.</em></p>}
      {beat.frame && <BeatPicture beat={beat} run={run} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored grid so the case can be seen on its own: {gridText(beats[0].run.input)}.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} run={run} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}
