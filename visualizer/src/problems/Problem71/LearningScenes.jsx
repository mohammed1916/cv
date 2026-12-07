// Guided-story scenes for Problem 71. Each picture reuses the normal-view scene on a real trace frame:
// the current input's frames for implementation scenes, an authored example's run for edge cases.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_BY_SCENE, exampleTrace, RULE_EXAMPLE } from './learningSteps.js'
import SimplifyPathScene from './SimplifyPathScene'
export { getLearningSteps } from './learningSteps.js'

const runOf = input => exampleTrace(input)

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const key = EDGE_BY_SCENE[id]
  if (key) {
    const input = edgeExamples[key]
    const answer = edgeAnswers[key]
    const example = runOf(input)
    return <>
      <p>Example: "{input}" simplifies to "{answer}".</p>
      {example.frames.length > 0 && <SimplifyPathScene run={example} step={example.frames.at(-1)} />}
    </>
  }
  if (id === 'rule-piece-meaning') {
    const example = exampleTrace(RULE_EXAMPLE)
    return <>
      <p>Example: "{RULE_EXAMPLE}" has every kind of piece and simplifies to "{example.result}".</p>
      <SimplifyPathScene run={example} step={example.frames.at(-1)} />
    </>
  }
  if (!run?.frames?.length) return <p role="status">Enter valid input to see this scene.</p>
  if (beat?.frame) return <SimplifyPathScene run={run} step={beat.frame} />
  if (id === 'input-output') return <SimplifyPathScene run={run} step={run.frames[0]} />
  if (id === 'expected-answer') return <>
    <p>For the current input the canonical path is <strong>"{run.result}"</strong>.</p>
    <SimplifyPathScene run={run} step={run.frames.at(-1)} />
  </>
  return null
}
