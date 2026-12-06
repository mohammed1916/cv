// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import LCABSTScene from './LCABSTScene'
import { buildTrace, parseInput } from './algorithm'

// Own sample input, used only when the current run never reaches a step (for example, no right move).
const SAMPLE_INPUT = { root: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 3, q: 5 }

// Own edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-self-ancestor', label: 'One target is the other target\'s ancestor', input: { root: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 2, q: 4 } },
  { sceneId: 'edge-root-split', label: 'Targets on opposite sides of the root', input: { root: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 0, q: 9 } },
  { sceneId: 'edge-small-tree', label: 'Two nodes only', input: { root: [2, 1], p: 1, q: 2 } },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-go-left': frame => frame.phase === 'go-left',
  'impl-go-right': frame => frame.phase === 'go-right',
  'impl-split': frame => frame.phase === 'split',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Begin at the root, before any comparison.',
  'impl-go-left': 'Both targets are smaller than the current node, so the loop moves to its left child.',
  'impl-go-right': 'Both targets are larger than the current node, so the loop moves to its right child.',
  'impl-split': 'The targets are not both on one side of this node, so this node is the answer and the code returns it.',
  'impl-done': 'The walk has returned the split node, so the result is ready.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with a root field holding the tree as a level-order array, plus integer fields p and q. The output is the value of the lowest common ancestor of p and q. A node counts as its own ancestor, so the answer can be one of the two targets.',
  'expected-answer': 'Find the deepest node that has both p and q somewhere in its subtree. The node itself may be p or q. The answer is always one node of the tree.',
  'req-bst-order': 'In this search tree, smaller values sit on the left and larger values sit on the right of every node. So at any node we can tell which side a value lies on without looking at the rest of the tree. The first decision below compares both targets with the current node.',
  'req-same-side': 'If both targets are smaller than the current node, both lie in its left subtree, so the answer is lower on the left. If both are larger, the answer is on the right. Any other case means the targets split around this node, which makes it the answer.',
  'req-self-ancestor': 'When one target is an ancestor of the other, that ancestor is the answer. The walk reaches it, sees that one target equals it, and stops. That is why equality counts as a split.',
  'edge-self-ancestor': 'In this example 2 is the parent of 4 in the tree, so 2 is the answer. The walk reaches 2 and stops, because 4 is not smaller or larger than 2 on its own side.',
  'edge-root-split': 'Here p and q lie on opposite sides of the root, so the root is the answer right away. The walk makes no move and stops at the first node.',
  'edge-small-tree': 'With only two nodes, the root is the answer when the other node is its child. The walk checks the root, sees that one target equals it, and stops.',
  'intuition-one-path': 'Only one path is followed from the root, and each step goes down one level. The node both targets fall under is found on this single path, so the walk never needs to visit other branches.',
  'alt-root-paths': 'Another method lists the path from the root to p and the path from the root to q, then returns the deepest node that appears in both lists. It gives the same answer, but it stores two lists and does not use the ordering of the tree.',
  'chosen-strategy': 'Walk from the root. Go left when both targets are smaller, go right when both are larger, and stop at the first node where they split or one equals it. The time is proportional to the tree height, and the extra space is constant.',
}

// Runs the algorithm on an authored input, for scenes that need a sample.
function sampleRun(input) {
  return buildTrace(parseInput(JSON.stringify(input)))
}

// Frames for one implementation scene. Uses the current run when it reaches the step, otherwise the sample run.
function implementationFrames(run, id) {
  const own = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (own.length) return { shownRun: run, frames: own, sampled: false }
  const sample = sampleRun(SAMPLE_INPUT)
  return { shownRun: sample, frames: sample.frames.filter(IMPLEMENTATION_FILTERS[id]), sampled: true }
}

// Shows the whole tree at the final step, so the answer can be seen on the drawing.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <LCABSTScene run={run} step={last} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// The first decision in the run: both targets compared with one node.
function FirstDecision({ run }) {
  const frame = run.frames.find(item => item.compare)
  if (!frame) return <p>This input needs no comparison, so the walk stops at the root.</p>
  return <>
    <LCABSTScene run={run} step={frame} />
    <p>{frame.compare.verdict}</p>
  </>
}

// An authored input whose walk is shown in full.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = sampleRun(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <LCABSTScene run={sample} step={sample.frames[sample.frames.length - 1]} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const { shownRun, frames, sampled } = implementationFrames(run, id)
    if (!frames.length) return <p>This step does not run for any input here.</p>
    return <>
      {sampled && <p><em>This step does not run for the current input, so a sample walk is shown.</em></p>}
      <ol>{frames.map((frame, index) => <li key={index}>
        <p>{IMPLEMENTATION_TEXT[id]} {frame.message}</p>
        <LCABSTScene run={shownRun} step={frame} />
        <p>{frame.why}</p>
      </li>)}</ol>
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-bst-order' || id === 'req-same-side' || id === 'req-self-ancestor') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstDecision run={run} />
  </>

  if (id === 'intuition-one-path' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
