// Guided-story scenes for Problem 50. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_FOR_SCENE, RULE_EXAMPLE } from './learningSteps.js'
import PowXNScene from './PowXNScene'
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
      <p>Example: {input.x} to the power {input.n} is {answer}.</p>
      {example.frames.length > 0 && <PowXNScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (id === 'rule-integer-exponent') {
    const example = runOf(RULE_EXAMPLE)
    return <>
      <p>Example: {RULE_EXAMPLE.x} to the power {RULE_EXAMPLE.n} is {example.result}.</p>
      <PowXNScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <PowXNScene run={run} step={beat.frame} />
  if (id === 'input-output') return <PowXNScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input the answer is <strong>{String(run.result)}</strong>.</p>
    <PowXNScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
