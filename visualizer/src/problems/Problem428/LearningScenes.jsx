// Scenes for the guided story. Every picture is drawn from the frames of one run, so it matches the code line being explained.
import SerializeNaryScene from './SerializeNaryScene'
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs, each with its own scene. They are small so the whole walk is easy to follow.
export const edgeExamples = [
  { sceneId: 'edge-empty-tree', label: 'Empty tree', input: 'null' },
  { sceneId: 'edge-leaf', label: 'One node, no children', input: '{"val":17,"children":[]}' },
  { sceneId: 'edge-repeated-values', label: 'Repeated values', input: '{"val":1,"children":[{"val":1,"children":[]},{"val":1,"children":[]}]}' },
]

// Implementation scenes show the trace frames for one kind of decision in the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-emit': frame => frame.phase === 'emit',
  'impl-descend': frame => frame.phase === 'descend',
  'impl-encoded': frame => frame.phase === 'encoded',
  'impl-decode': frame => frame.phase === 'decode',
  'impl-read': frame => frame.phase === 'read',
  'impl-attach': frame => frame.phase === 'attach',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Check the root first. An empty tree is written as the empty string, and otherwise the walk starts at the root.',
  'impl-emit': 'Write the node as a value followed by its child count. The count tells the reader how many children come next.',
  'impl-descend': 'Visit the children in their original order. Each child is written completely before the next sibling.',
  'impl-encoded': 'Every node has been written, so the tokens are joined with commas into one string.',
  'impl-decode': 'Decoding starts at the first token. The string is read from left to right, two tokens at a time.',
  'impl-read': 'Read a value and a child count, then create that node. The count says how many children to read next.',
  'impl-attach': 'A finished child is attached to its parent in place, so the children keep the order they were written in.',
  'impl-done': 'All tokens are consumed and the root is complete. The rebuilt tree has the same values and ordered children.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is one root node as a nested object with a value and a list of children, or null for an empty tree. The output is a string that can be turned back into the same ordered tree.',
  'expected-answer': 'The rebuilt tree must match the original in every value and in the order of every children list. Repeated values must not confuse the rebuild, so the encoding has to carry the shape, not just the values.',
  'intuition-child-count': 'A value alone does not say where a node ends. Writing the child count after each value tells the reader exactly how many subtrees follow, so no separator or end marker is needed.',
  'edge-empty-tree': 'An empty tree has no node to write, so the encoding is the empty string. Decoding the empty string gives null, which keeps the two directions consistent.',
  'edge-leaf': 'A single node with no children writes one value and the count 0. Decoding reads that pair and finds nothing to attach.',
  'edge-repeated-values': 'Every value here is 1, so the values alone say nothing about shape. The child counts still tell the reader where each subtree ends.',
  'chosen-strategy': 'Preorder with child counts writes each node once and reads each token once. That gives O(n) time and O(n) space for n nodes.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: [IMPLEMENTATION_TEXT[scene.id], frame.why, frame.message].filter(Boolean).join(' '),
      frame,
    }))
  }
  const edge = edgeExamples.find(item => item.sceneId === scene.id)
  if (edge) {
    const edgeRun = buildTrace(parseInput(edge.input))
    return edgeRun.frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame, run: edgeRun }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const EMPTY_STEP = { tokens: [], tokenPos: null, built: null, current: null, message: '' }

// Draws the shared tree-and-token picture for the current beat. The beat's frame supplies the state.
export default function SerializeLearningScene({ beat, run }) {
  const activeRun = beat?.run ?? run
  const step = beat?.frame ?? EMPTY_STEP
  if (!activeRun) return null
  return <div>
    <SerializeNaryScene run={activeRun} step={step} />
    {step.compare && <p aria-label="Comparison">
      <strong>{step.compare.left.label}:</strong> {step.compare.left.value} {step.compare.op} <strong>{step.compare.right.label}:</strong> {step.compare.right.value}. {step.compare.verdict}
    </p>}
  </div>
}
