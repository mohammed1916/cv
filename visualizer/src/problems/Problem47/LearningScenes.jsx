// Guided-story scenes for Problem 47. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_FOR_SCENE, RULE_EXAMPLE } from './learningSteps.js'
import PermutationsIIScene from './PermutationsIIScene'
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
      <p>Example: [{input.join(', ')}] has {answer} distinct {answer === 1 ? 'ordering' : 'orderings'}.</p>
      {example.frames.length > 0 && <PermutationsIIScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (id === 'rule-distinct-orderings') {
    const example = runOf(RULE_EXAMPLE)
    return <>
      <p>Example: [{RULE_EXAMPLE.join(', ')}] has {example.result.length} distinct orderings.</p>
      <PermutationsIIScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <PermutationsIIScene run={run} step={beat.frame} />
  if (id === 'input-output') return <PermutationsIIScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>The current input has <strong>{run.result.length}</strong> distinct {run.result.length === 1 ? 'ordering' : 'orderings'}.</p>
    <PermutationsIIScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
