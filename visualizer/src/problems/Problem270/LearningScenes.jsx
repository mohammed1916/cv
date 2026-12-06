// Scenes for the guided story. Each scene is one phase of the walk; every picture is drawn from the same run.
import ClosestBstScene from './ClosestBstScene'

// One beat per frame of the phase. The scene id is the phase id from algorithm.js (init, check, move, done).
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

function CompareLine({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label} <output>{compare.right.value}</output>.
    {' '}{compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <div>
    {frames.map((frame, index) => <div key={index}>
      <ClosestBstScene run={run} step={frame} />
      <p>{frame.message}</p>
      <CompareLine compare={frame.compare} />
    </div>)}
  </div>
}
