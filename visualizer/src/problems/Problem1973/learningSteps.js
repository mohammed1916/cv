// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs (level-order, null for a missing child). They are not taken from any problem statement.
export const edgeExamples = {
  zeroLeaf: '[0]',
  nonzeroLeaf: '[5]',
  gap: '[3,null,3]',
  negative: '[-2,-3,1]',
  mixed: '[6,2,4,1,1,null,3]',
  noMatch: '[5,1,1]',
}

// Each requirement edge scene names one example (or none) and the answer the scene describes.
export const edgeScenes = {
  'edge-zero-leaf': { example: 'zeroLeaf', answer: 1, text: 'A leaf with value 0 has no descendants, so its descendant sum is 0. The two values match, and the leaf counts.' },
  'edge-nonzero-leaf': { example: 'nonzeroLeaf', answer: 0, text: 'A leaf with value 5 has an empty descendant sum of 0. The value and the sum differ, so the leaf does not count.' },
  'edge-missing-children': { example: 'gap', answer: 1, text: 'A null entry keeps its slot in the level-order array. Here the root has no left child, so the right child is still the root’s right child, and the root still matches its sum of 3.' },
  'edge-negative': { example: 'negative', answer: 1, text: 'Negative values add like any others. The root -2 matches -3 + 1 = -2, so it counts, while the two leaves do not.' },
  'edge-mixed-subtrees': { example: 'mixed', answer: 1, text: 'A parent compares its value with the subtree totals of its children, not with the raw child values. Only the node with value 2 has children 1 and 1 that add to its value, so it is the single match.' },
  'edge-no-match': { example: 'noMatch', answer: 0, text: 'When no node equals its descendant sum, the count stays at zero. Every node is still visited once before the answer is reported.' },
  'edge-empty-input': { example: null, answer: null, text: 'An empty array has no root, so the parser rejects it before any step runs. The visualization needs at least one entry.' },
  'edge-null-root': { example: null, answer: null, text: 'The first entry is the root. A null root cannot be traced, so the parser rejects an input whose first entry is null.' },
}

export function edgeRun(key) {
  return buildTrace(parseInput(edgeExamples[key]))
}

const PHASE_WHY = {
  visit: 'Children are visited before their parent, so each child’s subtree total is ready when the parent is checked.',
  done: 'Every node has been visited once, so the count of matches is final.',
}

const TEXT = {
  'input-output': 'The input is a level-order array of up to 15 integers, with null for a missing child. The answer is the number of nodes whose value equals the sum of all values below them.',
  'expected-answer': 'The answer is a single count. For the current input, the count is shown below.',
  'descendant-rule': 'The descendant sum of a node is the sum of every value in its subtree except its own value. A leaf has no descendants, so its descendant sum is 0.',
  'post-order-totals': 'A node’s subtree total is its value plus the totals of its two children. Computing children first gives each parent the numbers it needs.',
  'child-totals': 'For a node, the descendant sum equals the left child’s subtree total plus the right child’s subtree total. A missing child contributes 0.',
  'compare-after-children': 'The comparison happens after both children return. The node’s value is checked against the sum of its children’s totals.',
  'recompute-subtrees': 'One option walks down from every node to total its subtree again. It is correct, but nodes near the top are summed many times, so the work grows with depth times size.',
  'collect-descendants': 'Another option lists every descendant of each node, then adds the list. It is easy to read, but the lists repeat most of the same nodes.',
  'two-traversals': 'A second option stores totals in one pass and compares in another. It is also linear, but it needs a separate table of totals.',
  'chosen-strategy': 'Use one post-order traversal. Each node returns its subtree total, and the parent compares its value with the two child totals.',
}

const EDGE_ONLY = Object.fromEntries(Object.entries(edgeScenes).map(([id, edge]) => [id, edge.text]))

// Implementation scenes take one beat per trace frame of the matching phase.
const PHASE_SCENES = { visit: 'visit', done: 'done' }

export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
  }
  const text = EDGE_ONLY[scene.id] ?? TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration: text }]
}
