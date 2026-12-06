// Guided-story scenes for Merge Two Binary Trees. Each scene is one stage of the recursive merge.
// The beats come from the frames of the run passed in, so every narration line is tied to a real
// frame: the walk starts at the roots, sums the values at a shared position, combines the children,
// and finally writes the merged tree back in level order.

// Scene ids follow the storyGuide phases the run reports: start, inspect (sum), update (combine), done.
const SCENES = [
  { id: 'line-1-start', phase: 'start', title: 'Start the walk from both roots' },
  { id: 'line-3-sum', phase: 'inspect', title: 'Add the values at a shared position' },
  { id: 'line-5-combine', phase: 'update', title: 'Combine the children and return the node' },
  { id: 'line-7-return', phase: 'done', title: 'Write the merged tree in level order' },
]

const SCENE_BY_ID = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))

// Narration for each scene. It explains what the recursion is doing at that stage.
export const SCENE_TEXT = {
  'line-1-start': 'Both trees are walked together from their roots. Positions are matched by where they sit in the tree, not by their values.',
  'line-3-sum': 'Where both trees have a node at the same position, their values are added into one new node. A position with only one node keeps that node, and a missing node counts as zero.',
  'line-5-combine': 'The children are merged the same way, left first and then right. Each child call returns a node, and this node takes those children before it is returned.',
  'line-7-return': 'Once every branch has returned, the merged tree is read back in level order, with null marking the gaps.',
}

// Returns one beat for every run frame that belongs to the scene's stage.
export function getLearningSteps({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info || !run || !Array.isArray(run.frames)) return []
  return run.frames
    .filter(frame => frame.phase === info.phase)
    .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[info.id]} ${frame.message ?? ''}`.trim(), frame }))
}

export default function LearningScenes({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info) return <p>{scene.title}</p>
  if (!run) return <p>No valid input.</p>
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>This stage does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    <ol>
      {steps.map((step, index) => (
        <li key={index}>
          <p>{step.frame.message}</p>
          {step.frame.metrics?.sum !== undefined && <p><em>Sum at this position: {step.frame.metrics.sum}</em></p>}
          {step.frame.result && <p><code>[{step.frame.result.map(v => (v === null ? 'null' : v)).join(', ')}]</code></p>}
        </li>
      ))}
    </ol>
  </>
}

export { SCENES as LINE_SCENES }
