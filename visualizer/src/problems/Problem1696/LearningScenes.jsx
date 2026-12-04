// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, edgeExamples } from './learningSteps.js'

export { getLearningSteps }

const Chip = ({ label }) => <span className="guided-learning__piece">{label}</span>

export default function LearningScenes({ scene, run, beat }) {
  const { nums, k } = run.input
  const edge = edgeExamples.find(example => example.id === scene.id)
  return <>
    <p role="status">{beat?.narration}</p>
    <div className="guided-learning__pieces" aria-label="Input values">
      {nums.map((value, i) => <Chip key={i} label={`${i}: ${value}`} />)}
    </div>
    <p>Window size k = {k}.</p>
    {edge && <small>Edge example: {edge.label}.</small>}
    {beat?.step && <p>Deque after this step: [{beat.step.snapshot.deque.join(', ')}]</p>}
  </>
}
