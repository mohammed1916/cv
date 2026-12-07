// Guided-story scenes for Problem 48. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_FOR_SCENE, RULE_EXAMPLE } from './learningSteps.js'
import RotateImageScene from './RotateImageScene'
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
      <p>Example: a {input.length} by {input.length} matrix, shown after the turn.</p>
      {example.frames.length > 0 && <RotateImageScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (id === 'rule-in-place') {
    const example = runOf(RULE_EXAMPLE)
    return <>
      <p>Example: the same 3 by 3 matrix, changed in place.</p>
      <RotateImageScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <RotateImageScene run={run} step={beat.frame} />
  if (id === 'input-output') return <RotateImageScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>The current matrix after a clockwise quarter turn:</p>
    <RotateImageScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
