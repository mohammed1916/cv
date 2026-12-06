// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import LargestBSTSubtreeScene from './LargestBSTSubtreeScene'
import { buildTrace, parseInput } from './algorithm'

// Own sample for the edge scenes. Node 6 breaks the root test, so the root is not counted but node 1 is.
const SAMPLE_INPUT = '[5,1,8,0,6,7,9]'

// Maps each implementation scene to the trace phase it shows.
const PHASE_FOR_SCENE = {
  'impl-start': 'init',
  'impl-visit': 'visit',
  'impl-valid': 'valid',
  'impl-invalid': 'invalid',
  'impl-done': 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a level-order array where null marks a missing child. The output is the number of nodes in the largest subtree that is a binary search tree. A subtree is any node together with everything below it.',
  'expected-answer': 'A binary search tree here means every value in the left side is strictly smaller than the node, and every value in the right side is strictly larger. A single node counts, so the answer is at least 1 when the tree is not empty.',
  'req-subtree-not-path': 'The subtree that is counted must include every node below its root, not just a chain of nodes. So a node can only be counted when its whole subtree is a BST, which is why the walk must report on both children first.',
  'impl-start': 'best starts at 0. The postorder walk visits children before their parent, so each node receives what its subtrees found.',
  'impl-visit': 'Both children have reported. The node is a BST root only when both children are BSTs and left.max < value < right.min.',
  'impl-valid': 'The test passed, so this subtree is a BST. Its size is the left size plus the right size plus one, and best keeps the larger value.',
  'impl-invalid': 'The test failed, so this subtree is not counted. The walk passes up the largest BST found below it, because that BST may still be the answer.',
  'impl-done': 'The walk has returned from the root. best holds the largest BST size found anywhere in the tree.',
  'edge-empty': 'An empty tree has no nodes, so there is no subtree to count. The code returns the empty subtree as a BST of size 0, so best stays 0 and the answer is 0.',
  'edge-mixed': 'In this sample, the left child of the root is a valid BST of size 3. The root fails because 6 sits in its left side, so the root is not counted. The largest BST is therefore 3, not the whole tree.',
  'chosen-strategy': 'One postorder pass gives every node the information it needs from its children. Each node is visited once, so the time is O(n), and the recursion uses O(h) space for a tree of height h.',
}

const EDGE_SCENES = { 'edge-empty': '[]', 'edge-mixed': SAMPLE_INPUT }

function Verdict({ frame }) {
  if (!frame?.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <div aria-label="Test for this node" style={{ margin: '8px 0', fontFamily: 'monospace' }}>
    <div>{left.label}: <output>{String(left.value)}</output> {op} {right.label}: <output>{String(right.value)}</output></div>
    <small>{verdict}</small>
  </div>
}

function ChildReports({ frame }) {
  if (!frame?.left || !frame?.right) return null
  const describe = child => child.isBST
    ? `BST, size ${child.size}, range ${child.min} to ${child.max}`
    : `not a BST, largest BST below has size ${child.size}`
  return <ul aria-label="Reports from the children">
    <li>Left child: {describe(frame.left)}</li>
    <li>Right child: {describe(frame.right)}</li>
  </ul>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame
  const isImplementation = Boolean(PHASE_FOR_SCENE[scene.id])
  if (isImplementation) {
    const step = frame ?? run.frames[run.frames.length - 1]
    return <>
      <LargestBSTSubtreeScene run={run} step={step} />
      <ChildReports frame={frame} />
      <Verdict frame={frame} />
    </>
  }
  if (EDGE_SCENES[scene.id] !== undefined) {
    const sample = buildTrace(parseInput(EDGE_SCENES[scene.id]))
    const last = sample.frames[sample.frames.length - 1]
    return <>
      <LargestBSTSubtreeScene run={sample} step={last} />
      <p>Result for this example: <output>{sample.result}</output></p>
    </>
  }
  // Text-only scenes still show the current run's tree so the picture matches the input.
  const step = run.frames[run.frames.length - 1]
  return <>
    <LargestBSTSubtreeScene run={run} step={step} />
    <p>Largest BST size for the current input: <output>{run.result}</output></p>
  </>
}
