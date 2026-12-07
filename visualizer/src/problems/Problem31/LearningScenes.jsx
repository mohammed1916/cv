// Guided-story scenes for Next Permutation. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace } from './algorithm'
import { edgeExamples, edgeAnswers } from './learningSteps'
import NextPermutationScene from './NextPermutationScene'
export { getLearningSteps } from './learningSteps'

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (beat?.example) {
    const nums = edgeExamples[beat.example]
    const example = buildTrace(nums)
    return <>
      <p>Example: [{nums.join(', ')}] becomes [{edgeAnswers[beat.example].join(', ')}].</p>
      <NextPermutationScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.step) return <NextPermutationScene run={run} step={beat.step} />
  if (id === 'input-output') return <NextPermutationScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>After the call the array is <strong>[{run.result.join(', ')}]</strong>.</p>
    <NextPermutationScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
