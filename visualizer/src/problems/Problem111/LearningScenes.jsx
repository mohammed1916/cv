// Guided-story scenes for Minimum Depth of Binary Tree. Each picture reuses the normal-view story on a real trace
// frame: the current input's frames for implementation scenes, an authored tree's run for edge cases.
import { buildTrace, parseInput } from './algorithm'
import { edgeExamples, edgeAnswers, EDGE_SCENES } from './learningSteps'
import MinimumDepthStory from './MinimumDepthStory'
export { getLearningSteps } from './learningSteps'

const REJECTED_EXAMPLE = [null, 4, 5]

function rejection(input) {
  try { parseInput(input); return null } catch (error) { return error.message }
}

const showsTree = run => run?.frames?.length > 0 && run.input.length > 0

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const key = EDGE_SCENES[id]
  if (key) {
    const tree = edgeExamples[key]
    const example = buildTrace(tree)
    return <>
      <p>Example: [{tree.map(String).join(', ')}] has minimum depth {edgeAnswers[key]}.</p>
      {showsTree(example) && <MinimumDepthStory run={example} stepIndex={example.frames.length - 1} />}
    </>
  }
  if (id === 'edge-rejected-input') return <p role="status">
    Input [{REJECTED_EXAMPLE.map(String).join(', ')}] is rejected: {rejection(REJECTED_EXAMPLE) ?? 'the parser accepts it'}.
  </p>
  if (!showsTree(run)) return <p role="status">The current tree is empty, so there is no node to draw. Its minimum depth is 0.</p>
  if (beat?.frame) return <MinimumDepthStory run={run} stepIndex={beat.frame.index} />
  if (id === 'input-output') return <MinimumDepthStory run={run} stepIndex={0} />
  if (id === 'expected-answer') return <>
    <p>The minimum depth of the current tree is <strong>{run.result}</strong>.</p>
    <MinimumDepthStory run={run} stepIndex={run.frames.length - 1} />
  </>
  return null
}
