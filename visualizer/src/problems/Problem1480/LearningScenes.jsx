import { buildTrace } from './algorithm.js'
import { edgeExamples } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const Chip = ({ label }) => <span className="guided-learning__piece">{label}</span>

// Each value paired with the running sum the solver stored at its position.
function PrefixRow({ values, sums }) {
  return <div className="guided-learning__pieces" aria-label="Input values and running sums">
    {values.map((value, i) => <Chip key={i} label={`${value} → ${sums[i]}`} />)}
  </div>
}

// Requirement scenes run the solver on their fixed example, so the picture never depends on the current input.
function EdgeScene({ scene, beat }) {
  const values = edgeExamples[scene.id]
  if (!values || values.length === 0) return <p>{beat.narration}</p>
  const sums = buildTrace(values).result
  return <>
    <p>{beat.narration}</p>
    {values.length <= 6
      ? <PrefixRow values={values} sums={sums} />
      : <p><small>{values.length} values; the last running sum is {sums.at(-1)}.</small></p>}
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step) {
    const { step } = beat
    return <>
      <p role="status">{beat.narration}</p>
      <p><small>Running total: {step.snapshot.total}. Stored positions: {step.snapshot.result.length} of {run.input.length}.</small></p>
      <PrefixRow values={run.input} sums={run.input.map((_, i) => (i < step.snapshot.result.length ? run.result[i] : '·'))} />
    </>
  }
  return <EdgeScene scene={scene} beat={beat ?? { narration: scene.title }} />
}
