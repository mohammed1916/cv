// Guided-story scenes for Problem 56. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_FOR_SCENE } from './learningSteps.js'
import MergeIntervalsScene from './MergeIntervalsScene'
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
      <p>Example: {input.map(pair => `[${pair.join(', ')}]`).join(' ')} merges to {answer.map(pair => `[${pair.join(', ')}]`).join(' ')}.</p>
      {example.frames.length > 0 && <MergeIntervalsScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <MergeIntervalsScene run={run} step={beat.frame} />
  if (id === 'input-output') return <MergeIntervalsScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input the merged intervals are <strong>{run.result.map(pair => `[${pair.join(', ')}]`).join(' ')}</strong>.</p>
    <MergeIntervalsScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
