// Guided-story scenes for Problem 34. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_FOR_SCENE, RULE_EXAMPLE } from './learningSteps.js'
import FindFirstLastPositionScene from './FindFirstLastPositionScene'
export { getLearningSteps } from './learningSteps.js'

const runOf = input => buildTrace(input)

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const key = EDGE_FOR_SCENE[id]
  if (key) {
    const input = edgeExamples[key]
    const answer = edgeAnswers[key]
    const example = runOf(input)
    return <>
      <p>Example: nums = [{input.nums.join(', ')}], target = {input.target}. The answer is [{answer.join(', ')}].</p>
      {example.frames.length > 0 && <FindFirstLastPositionScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (id === 'rule-first-and-last') {
    const example = runOf(RULE_EXAMPLE)
    return <>
      <p>Example: nums = [{RULE_EXAMPLE.nums.join(', ')}], target = {RULE_EXAMPLE.target}. The answer is [{example.result.join(', ')}].</p>
      <FindFirstLastPositionScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <FindFirstLastPositionScene run={run} step={beat.frame} />
  if (id === 'input-output') return <FindFirstLastPositionScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input the answer is <strong>[{run.result.join(', ')}]</strong>.</p>
    <FindFirstLastPositionScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
