// Guided-story scenes for Plus One. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_SCENES, rejectedExample } from './learningSteps.js'
import PlusOneScene from './PlusOneScene'
export { getLearningSteps } from './learningSteps.js'

function rejection(digits) {
  try { parseInput(JSON.stringify(digits)); return null } catch (error) { return error.message }
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const key = EDGE_SCENES[id]
  if (key) {
    const digits = edgeExamples[key]
    const example = buildTrace(digits)
    return <>
      <p>Example: [{digits.join(', ')}] plus one is [{edgeAnswers[key].join(', ')}].</p>
      <PlusOneScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (id === 'edge-leading-zero') return <p role="status">
    Input [{rejectedExample.join(', ')}] is rejected: {rejection(rejectedExample) ?? 'the parser accepts it'}.
  </p>
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <PlusOneScene run={run} step={beat.frame} />
  if (id === 'input-output') return <PlusOneScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input the result is <strong>[{run.result.join(', ')}]</strong>.</p>
    <PlusOneScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
