// Guided-story scenes for N-Queens. Each picture reuses the normal-view board on a real trace frame:
// the current input's frames for implementation scenes, an authored board size's frame for edge cases.
import { edgeAnswers, EDGE_SCENES, edgeBeatData } from './learningSteps.js'
import NQueensScene from './NQueensScene'
export { getLearningSteps } from './learningSteps.js'

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (EDGE_SCENES[id]) {
    const { key, sample, frame } = edgeBeatData(id)
    return <>
      <p>Example: an {sample.input} by {sample.input} board has {edgeAnswers[key]} {edgeAnswers[key] === 1 ? 'arrangement' : 'arrangements'}.</p>
      <NQueensScene run={sample} step={frame} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.step) return <NQueensScene run={run} step={beat.step} />
  if (id === 'input-output') return <NQueensScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>An {run.input} by {run.input} board has <strong>{run.result.length}</strong> {run.result.length === 1 ? 'arrangement' : 'arrangements'}.</p>
    <NQueensScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
