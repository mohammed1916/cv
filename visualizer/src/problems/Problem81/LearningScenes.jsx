// Guided-story scenes for Search in Rotated Sorted Array II. Each picture reuses the normal-view scene on a real
// trace frame: the current input's frames for implementation scenes, an authored example's run for edge cases.
import { edgeExamples, edgeAnswers, ruleExample, exampleRun } from './learningSteps.js'
import SearchRotatedArrayIIScene from './SearchRotatedArrayIIScene'
export { getLearningSteps } from './learningSteps.js'

function Example({ example, answer }) {
  const run = exampleRun(example)
  return <>
    <p>Example: nums = [{example.nums.join(', ')}], target = {example.target}. The answer is <strong>{String(answer ?? run.result)}</strong>.</p>
    <SearchRotatedArrayIIScene run={run} step={run.frames.at(-1)} />
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (edgeExamples[id]) return <Example example={edgeExamples[id]} answer={edgeAnswers[id]} />
  if (id === 'rule-presence') return <Example example={ruleExample} />
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <SearchRotatedArrayIIScene run={run} step={beat.frame} />
  if (id === 'input-output') return <SearchRotatedArrayIIScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is <strong>{String(run.result)}</strong>.</p>
    <SearchRotatedArrayIIScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
