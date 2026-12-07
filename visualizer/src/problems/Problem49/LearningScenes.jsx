// Guided-story scenes for Problem 49. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_FOR_SCENE, RULE_EXAMPLE } from './learningSteps.js'
import GroupAnagramsScene from './GroupAnagramsScene'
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
      <p>Example: {input.map(word => `"${word}"`).join(', ')} forms {answer.length} {answer.length === 1 ? 'group' : 'groups'}.</p>
      {example.frames.length > 0 && <GroupAnagramsScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (id === 'req-anagram') {
    const example = runOf(RULE_EXAMPLE)
    return <>
      <p>Example: {RULE_EXAMPLE.join(', ')} forms {example.result.length} groups.</p>
      <GroupAnagramsScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <GroupAnagramsScene run={run} step={beat.frame} />
  if (id === 'input-output') return <GroupAnagramsScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>The current input forms <strong>{run.result.length}</strong> {run.result.length === 1 ? 'group' : 'groups'}.</p>
    <GroupAnagramsScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
