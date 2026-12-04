// Scenes for the guided story. Each picture comes from the same run that drives the walkthrough.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const Cells = ({ values, mark }) => <div className="guided-learning__pieces">
  {values.map((v, i) => <span key={i} className="guided-learning__piece" data-tone={mark?.(i) ? 'active' : undefined}>
    {i}: {v}
  </span>)}
</div>

export default function LearningScenes({ scene, run, beat }) {
  const n = run?.input?.n
  const finalValues = run ? (run.frames.at(-1)?.snapshot?.values ?? []) : []
  const step = beat?.step
  const snapshot = step?.snapshot

  if (scene.id.startsWith('trace-')) {
    if (!snapshot) return <p role="status">{beat?.narration}</p>
    const { values, index, half } = snapshot
    return <>
      <Cells values={values} mark={i => i === index || i === half} />
      <p role="status">{beat.narration}</p>
    </>
  }

  if (scene.id === 'chosen-bottom-up') return <>
    <p>Chosen approach for n = {n ?? 'the current input'}:</p>
    <Cells values={finalValues} />
  </>

  return <>
    {run && <p>Current input: n = {n}. Largest value: <strong>{run.result}</strong></p>}
    {run && finalValues.length > 0 && <Cells values={finalValues} />}
  </>
}
