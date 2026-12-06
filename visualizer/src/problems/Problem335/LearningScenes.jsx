// Guided-learning scenes for Problem 335. Each beat is one trace frame from the same run the walkthrough uses,
// so the picture always matches the line of code the narration describes.
import SelfCrossingScene from './SelfCrossingScene'

// Scene id -> the trace frames it shows. Each id is tied to one line group of the code.
const SCENE_FILTERS = {
  'start': frame => frame.phase === 'init',
  'move': frame => frame.phase === 'move',
  'case-1': frame => frame.phase === 'check' && frame.activeLine === 4,
  'case-2': frame => frame.phase === 'check' && frame.activeLine === 5,
  'case-3': frame => frame.phase === 'check' && frame.activeLine === 6,
  'crossing': frame => frame.phase === 'crossing',
  'complete': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'start': 'The path starts at the origin. The loop in the code has not started yet, so nothing is compared.',
  'move': 'Each pass of the loop draws the next move. The moves turn left each time, so they cycle North, West, South, East.',
  'case-1': 'The first IF compares the newest move with the one three back. Both halves must hold for the path to touch itself.',
  'case-2': 'The second IF checks the pattern four moves back. It needs the middle pair to match and the newest move to reach far enough.',
  'case-3': 'The third IF checks the five-back pattern. All four parts must hold together before the path is called not simple.',
  'crossing': 'A pattern matched, so the code returns True at this line. The highlighted point is where the path meets an earlier move.',
  'complete': 'The moves ran out and no pattern matched, so the code returns False. The path never meets itself.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = SCENE_FILTERS[scene.id]
  if (!filter) return []
  const frames = run.frames.filter(filter)
  return frames.map(frame => ({
    title: scene.title,
    narration: `${SCENE_TEXT[scene.id]} ${frame.why}`,
    frame,
  }))
}

// Shows the comparison the frame made, using the values the trace recorded for it.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    <code>{compare.left.label} = {compare.left.value}</code> {compare.op} <code>{compare.right.label} = {compare.right.value}</code>
    {compare.verdict ? <> : {compare.verdict}</> : null}
  </p>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!frame) return <p>This check does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <SelfCrossingScene run={run} step={frame} />
    <Comparison compare={frame.compare} />
    <p>{frame.message}</p>
  </>
}
