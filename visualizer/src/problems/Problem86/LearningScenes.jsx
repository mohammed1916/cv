// Guided-story scenes for Problem 86. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EXAMPLE_FOR_SCENE } from './learningSteps.js'
import PartitionListScene from './PartitionListScene'
export { getLearningSteps } from './learningSteps.js'

const runOf = input => buildTrace(input)

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const key = EXAMPLE_FOR_SCENE[id]
  if (key) {
    const input = edgeExamples[key]
    const answer = edgeAnswers[key]
    const example = runOf(input)
    return <>
      <p>Example: list [{input.list.join(', ')}] with x = {input.x} becomes [{answer.join(', ')}].</p>
      {example.frames.length > 0 && <PartitionListScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <PartitionListScene run={run} step={beat.frame} />
  if (id === 'input-output') return <PartitionListScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input the list becomes <strong>[{run.result.join(', ')}]</strong>.</p>
    <PartitionListScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
