// Guided-learning scenes for Problem 431. Every picture is drawn from the trace frames of the
// run the walkthrough uses, so each scene matches the pseudocode line it names.
import EncodeScene from './Problem431Scene'
import { buildTrace, parseInput } from './algorithm'

// Frame filters: each implementation scene shows the frames for one pseudocode line group.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.activeLine === 1,
  'impl-create': frame => frame.activeLine === 2 || frame.activeLine === 3,
  'impl-children': frame => frame.activeLine === 4,
  'impl-left': frame => frame.activeLine === 5 || frame.activeLine === 6,
  'impl-right': frame => frame.activeLine === 7 || frame.activeLine === 8 || frame.activeLine === 9,
  'impl-return': frame => frame.activeLine === 10,
}

// Authored edge inputs. These are our own small trees, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-empty', label: 'Empty tree', input: '' },
  { sceneId: 'edge-single', label: 'One node, no children', input: '7' },
  { sceneId: 'edge-wide', label: 'One parent with four children', input: '1->2,3,4,5' },
  { sceneId: 'edge-deep', label: 'Children under the last child', input: '1->2,3->4,5->6' },
]

const SCENE_TEXT = {
  'input-output': 'The input is an N-ary tree written as root->children. The output is a binary tree with the same nodes, where each node has a left link (its first child) and a right link (its next sibling). Decoding the binary tree must restore every child list in its original order.',
  'expected-answer': 'The answer keeps every node and the order of each child list. Nothing is copied twice and no node is dropped, so the binary tree has exactly as many nodes as the N-ary tree.',
  'req-first-child-left': 'A binary node has only two links. The first child of an N-ary node is the one that hangs directly below it, so it becomes the left link. That link carries the child, and the child keeps its own subtree.',
  'req-siblings-right': 'Later children cannot use the left link again, because it is taken. Instead, each later child becomes the right link of the sibling before it. A right link therefore means "next sibling", not an ordinary right subtree.',
  'impl-start': 'The encode call starts at the root. Nothing has been built yet, so the binary tree is still empty.',
  'impl-create': 'The current N-ary node gets a binary node with the same value. Its links are not known yet, so they stay empty until its children are checked.',
  'impl-children': 'The check asks whether the node has children. A node with no children has no links to make. A node with children goes on to link its first child on the left.',
  'impl-left': 'The first child is encoded and becomes the left link. The sibling pointer then starts at that child, so the next child can be attached to its right.',
  'impl-right': 'Each later child is encoded and attached as the right link of the current sibling. The sibling pointer then moves to that new child, so the chain keeps the original order.',
  'impl-return': 'All children of this node are linked, so the call returns its binary node. The parent link that points here is already set, so nothing else is changed on the way back.',
  'edge-empty': 'With no root, the function returns an empty binary tree straight away. Nothing is created and no link is made.',
  'edge-single': 'A single node has no children, so it is created and returned with no links. This shows that the check for children is needed before any link is made.',
  'edge-wide': 'All four children are siblings of one parent. The first is the left link, and each later one hangs off the right link of the previous one, so the chain has three right links.',
  'edge-deep': 'Each child with its own child is encoded by the same rule. The last child of each group becomes the sibling anchor for the next group, which shows that the rule works at every depth.',
  'chosen-strategy': 'Use the first child as the left link and chain the later siblings on the right. Each node is visited once, so the time is O(n), and the recursion depth gives the O(h) stack space.',
}

// Scene steps for the guided story. Each step carries the frame it draws, so seeking is exact.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (example) {
    const sample = traceFor(example.input)
    return [{ title: scene.title, narration: text, frame: sample.frames.at(-1) }]
  }
  return [{ title: scene.title, narration: text, frame: run.frames.at(-1) }]
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <EncodeScene run={run} step={frame} />
    </li>)}</ol>
  }

  const example = edgeExamples.find(item => item.sceneId === id)
  if (example) {
    const sample = traceFor(example.input)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p><strong>{example.label}</strong></p>
      <EncodeScene run={sample} step={sample.frames.at(-1)} />
    </>
  }

  const text = SCENE_TEXT[id] ?? scene.title
  if (!run?.frames?.length) return <p>{text}</p>
  return <>
    <p>{text}</p>
    <EncodeScene run={run} step={run.frames.at(-1)} />
  </>
}
