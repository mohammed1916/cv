// Guided-story scenes for Minimum Window Substring. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for the implementation scenes, and an authored example's final frame for edge cases.
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeAnswers, EXAMPLE_FOR_SCENE } from './learningSteps.js'
import MinimumWindowSubstringScene from './MinimumWindowSubstringScene'
export { getLearningSteps } from './learningSteps.js'

function EdgeExample({ example, answer }) {
  const run = buildTrace(example)
  return <>
    <p>Example: s = "{example.s}", t = "{example.t}". The answer is {answer === '' ? 'the empty string' : `"${answer}"`}.</p>
    {run.frames.length > 0 && <MinimumWindowSubstringScene run={run} step={run.frames.at(-1)} />}
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const key = EXAMPLE_FOR_SCENE[id]
  if (key) return <EdgeExample example={edgeExamples[key]} answer={edgeAnswers[key]} />
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <MinimumWindowSubstringScene run={run} step={beat.frame} />
  if (id === 'input-output') return <MinimumWindowSubstringScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is {run.result === '' ? 'the empty string' : <strong>"{run.result}"</strong>}.</p>
    <MinimumWindowSubstringScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
