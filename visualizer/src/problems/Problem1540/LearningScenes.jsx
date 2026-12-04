// Scenes for the guided story. Narration comes from learningSteps.js, which reads the same trace frames as the walkthrough.
import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  return <section aria-label={scene.title}>
    {beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}
    {run?.input && <p><small>Input: s = {JSON.stringify(run.input.s)}, t = {JSON.stringify(run.input.t)}, k = {run.input.k}.</small></p>}
  </section>
}
