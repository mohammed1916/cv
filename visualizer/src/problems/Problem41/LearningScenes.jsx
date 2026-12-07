// Guided-story scenes for Problem 41. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_SCENES } from './learningSteps.js'
import FirstMissingPositiveScene from './Problem41Scene'
export { getLearningSteps } from './learningSteps.js'

const runOf = input => buildTrace(input)

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const key = EDGE_SCENES[id]
  if (key) {
    const input = edgeExamples[key]
    const answer = edgeAnswers[key]
    const example = runOf(input)
    return <>
      <p>Example: [{input.join(', ')}] has first missing positive {answer}.</p>
      {example.frames.length > 0 && <FirstMissingPositiveScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <FirstMissingPositiveScene run={run} step={beat.frame} />
  if (id === 'input-output') return <FirstMissingPositiveScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input the first missing positive is <strong>{run.result}</strong>.</p>
    <FirstMissingPositiveScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
