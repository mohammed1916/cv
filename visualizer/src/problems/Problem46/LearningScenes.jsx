// Guided-story scenes for Permutations. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_SCENE_EXAMPLE } from './learningSteps.js'
import PermutationsScene from './PermutationsScene'
export { getLearningSteps } from './learningSteps.js'

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const key = EDGE_SCENE_EXAMPLE[id]
  if (key) {
    const nums = edgeExamples[key]
    const example = buildTrace(nums)
    return <>
      <p>Example: [{nums.join(', ')}] has {edgeAnswers[key]} orderings.</p>
      <PermutationsScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <PermutationsScene run={run} step={beat.frame} />
  if (id === 'input-output') return <PermutationsScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>The current input has <strong>{run.result.length}</strong> orderings.</p>
    <PermutationsScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
