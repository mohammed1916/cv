// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import SummaryRangesScene from './SummaryRangesScene'

// Scene ids are the trace phases, so each scene shows exactly the frames of that phase.
const PHASE_TEXT = {
  start: 'Before any value arrives, the list of ranges is empty.',
  locate: 'For each new value, find its place among the sorted ranges.',
  merge: 'When the value touches a neighbour, extend or join ranges instead of adding a new one.',
  insert: 'When the value touches no neighbour, it starts its own range.',
  done: 'After the last value, the ranges are the answer.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = PHASE_TEXT[scene.id]
  if (!text) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why || text, frame }))
}

// The comparison the frame made, written out in words so the picture matches the code line.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const text = PHASE_TEXT[scene.id]
  if (!run) return <p>Enter valid input to see this step.</p>
  if (!text) return <p>This step does not run for the current input.</p>

  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>

  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <SummaryRangesScene run={run} step={frame} />
      <Comparison compare={frame.compare} />
    </li>)}</ol>
  </>
}
