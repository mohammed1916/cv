// Scenes for the guided story. Every picture is drawn from frames of a real run (or an authored sample run
// when the learner's run never reaches that step), so each tree matches the pseudocode line being explained.
import BinaryTreeView from '../../components/shared/BinaryTreeView'
import { fromLevelOrder } from '../../components/shared/binaryTree.js'
import { buildTrace, parseInput } from './algorithm.js'

// Authored example inputs. These are our own small trees, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-leaf', label: 'Key at a leaf', input: '{"tree":[5,3,8,2,4,7,9],"key":2}' },
  { sceneId: 'edge-one-child', label: 'Key with one child', input: '{"tree":[5,3,8,2,null,null,9],"key":3}' },
  { sceneId: 'edge-two-children', label: 'Key with two children', input: '{"tree":[5,3,8,2,4,7,9],"key":3}' },
  { sceneId: 'edge-absent', label: 'Key not in the tree', input: '{"tree":[5,3,8],"key":6}' },
]

const SAMPLE = '{"tree":[5,3,8,2,4,7,9],"key":3}'

// Implementation scenes show the trace frames that belong to one part of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-search': frame => ['checking', 'go_left', 'go_right'].includes(frame.phase),
  'impl-found': frame => ['found_node', 'delete_node'].includes(frame.phase),
  'impl-successor': frame => ['successor', 'replace', 'remove_successor'].includes(frame.phase),
  'impl-done': frame => ['done', 'not_found'].includes(frame.phase),
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start at the root, because the key can only be found by searching down from it.',
  'impl-search': 'At each node, compare the key with the node value and move to the one side that can hold it.',
  'impl-found': 'When the key matches, this node is removed. A node with at most one child is replaced by that child, or by nothing.',
  'impl-successor': 'A node with two children copies its inorder successor, then removes that successor from the right subtree.',
  'impl-done': 'When the recursion unwinds, the root of the updated tree is returned. If the search reached an empty child, the key was absent and the tree is unchanged.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a JSON object with a level-order tree and an integer key. The output is the root of the tree after the node holding that key is removed. The result must still be a binary search tree.',
  'expected-answer': 'The answer is the same tree with one node removed, or unchanged when the key is absent. Its inorder reading loses exactly that key and keeps every other value in order. The shape can change, so compare the result by its values and structure.',
  'req-bst-order': 'In a binary search tree, every value in the left subtree is smaller than the node and every value in the right subtree is larger. This is why one comparison tells the search which side to enter. Reading the tree in order gives its values in increasing order.',
  'req-three-cases': 'Once the key is found, there are three cases. With no left child, the right child takes its place. With no right child, the left child takes its place. With two children, a replacement value is needed, and the next scenes explain it.',
  'req-successor': 'The inorder successor is the smallest value larger than the removed key. It is the leftmost node of the right subtree, so it never has a left child. Copying it into the removed position keeps smaller values on the left and larger values on the right.',
  'edge-leaf': 'Key 2 sits at a leaf, which has no children. Nothing needs to replace it, so its parent stops pointing to it. The rest of the tree is unchanged.',
  'edge-one-child': 'Key 3 has only a left child, the value 2. That child takes the place of the removed node, so the root now points to 2 on its left. Every value in that subtree is still on the correct side of the root.',
  'edge-two-children': 'Key 3 has children 2 and 4. Its inorder successor is 4, the smallest value in its right subtree. The value 4 is copied into this node, and the old 4 is removed from the right subtree where it has no left child.',
  'edge-absent': 'The key 6 is not in this tree, so the search reaches an empty child and stops. The tree is returned unchanged. Returning the original root is a valid result, not an error.',
  'intuition-compare': 'Each comparison discards one whole side of the tree, so the search walks down a single path. The cost is the height of the tree rather than its size. The frames below show the comparison made at each node on that path.',
  'intuition-copy-successor': 'Copying the successor keeps the tree a BST, because it is the smallest value that is still larger than the removed key. Only the value changes here, not the shape. The duplicate that remains is then deleted from the right subtree.',
  'impl-start': IMPLEMENTATION_TEXT['impl-start'],
  'impl-search': IMPLEMENTATION_TEXT['impl-search'],
  'impl-found': IMPLEMENTATION_TEXT['impl-found'],
  'impl-successor': IMPLEMENTATION_TEXT['impl-successor'],
  'impl-done': IMPLEMENTATION_TEXT['impl-done'],
}

// Scene order for the guided story. The application decides how these stages are shown.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
    { id: 'input-output', title: 'Input and output' },
    { id: 'expected-answer', title: 'Expected answer' },
  ] },
  { id: 'rules', label: 'Rules', title: 'Know the rules', scenes: [
    { id: 'req-bst-order', title: 'Ordering rule' },
    { id: 'req-three-cases', title: 'Three removal cases' },
    { id: 'req-successor', title: 'Inorder successor' },
  ] },
  { id: 'edges', label: 'Edge cases', title: 'Check the edge cases', scenes: [
    { id: 'edge-leaf', title: 'Leaf' },
    { id: 'edge-one-child', title: 'One child' },
    { id: 'edge-two-children', title: 'Two children' },
    { id: 'edge-absent', title: 'Absent key' },
  ] },
  { id: 'intuition', label: 'Intuition', title: 'Build the idea', scenes: [
    { id: 'intuition-compare', title: 'Walk one path' },
    { id: 'intuition-copy-successor', title: 'Copy, then remove' },
  ] },
  { id: 'implementation', label: 'Code', title: 'Follow the code', scenes: [
    { id: 'impl-start', title: 'Start at the root' },
    { id: 'impl-search', title: 'Compare and move' },
    { id: 'impl-found', title: 'Found the key' },
    { id: 'impl-successor', title: 'Successor case' },
    { id: 'impl-done', title: 'Return the root' },
  ] },
]

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

// Uses the learner's run when it reaches the requested frames; otherwise uses an authored sample run.
function framesFor(run, filter) {
  const own = run?.frames?.filter(filter) ?? []
  if (own.length) return { source: run, frames: own }
  const sample = traceFor(SAMPLE)
  return { source: sample, frames: sample.frames.filter(filter) }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const { frames } = framesFor(run, filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// One tree from a frame. The current node, the node holding the key and the successor get distinct colours.
function FrameTree({ frame, caption }) {
  const states = {}
  if (frame.current !== null && frame.current !== undefined) states[frame.current] = 'current'
  if (frame.found !== null && frame.found !== undefined) states[frame.found] = 'restart'
  if (frame.successor !== null && frame.successor !== undefined) states[frame.successor] = 'extend'
  return <BinaryTreeView root={frame.tree} states={states} label={caption} />
}

function inorder(node, out = []) {
  if (node) { inorder(node.left, out); out.push(node.val); inorder(node.right, out) }
  return out
}

function Outcome({ run }) {
  const before = fromLevelOrder(run.input.tree)
  return <>
    <p>Key to delete: <output>{run.input.key}</output></p>
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <BinaryTreeView root={before} label="Input tree" />
      <BinaryTreeView root={run.result} label="Returned tree" />
    </div>
  </>
}

function OrderedValues({ run }) {
  const values = inorder(fromLevelOrder(run.input.tree))
  return <>
    <BinaryTreeView root={fromLevelOrder(run.input.tree)} label="Input tree" />
    <p>Inorder reading of this tree: <output>{values.join(', ') || 'empty'}</output></p>
  </>
}

function EdgeExample({ id }) {
  const example = edgeExamples.find(item => item.sceneId === id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label={example.label}>
    <p><strong>{example.label}</strong></p>
    <Outcome run={sample} />
  </section>
}

function FrameList({ run, filter }) {
  const { frames } = framesFor(run, filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <p><small>{frame.why}</small></p>
    <FrameTree frame={frame} caption={`Tree at step ${index + 1}`} />
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <FrameList run={run} filter={IMPLEMENTATION_FILTERS[id]} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-bst-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <OrderedValues run={run} />
  </>

  if (id === 'req-three-cases') return <>
    <p>{SCENE_TEXT[id]}</p>
    {['edge-leaf', 'edge-one-child', 'edge-two-children'].map(sceneId => <EdgeExample key={sceneId} id={sceneId} />)}
  </>

  if (id === 'req-successor') {
    const { frames } = framesFor(run, frame => frame.phase === 'successor')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frames[0] && <FrameTree frame={frames[0]} caption="Successor search" />}
    </>
  }

  if (id === 'intuition-compare') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} filter={frame => frame.phase === 'checking'} />
  </>

  if (id === 'intuition-copy-successor') {
    const { frames } = framesFor(run, frame => frame.phase === 'replace')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frames[0] && <FrameTree frame={frames[0]} caption="After copying the successor" />}
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
