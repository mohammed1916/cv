// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored inputs for the edge-case scenes. They are invented here, not copied from any problem statement.
export const edgeExamples = {
  single: { parents: [-1], queries: [[0, 5]] },
  chain: { parents: [-1, 0, 1, 2], queries: [[3, 2], [2, 0]] },
  siblings: { parents: [-1, 0, 0, 1], queries: [[2, 0]] },
  childOfRoot: { parents: [-1, 0], queries: [[1, 6], [1, 0]] },
  sharedNode: { parents: [-1, 0, 0, 2], queries: [[3, 1], [3, 6]] },
  bound: { parents: [-1], queries: [[0, 63]] },
}

// One requirement scene per edge case. `expect` is the answer list the example must produce.
export const edgeScenes = {
  'edge-single-node': { example: 'single', expect: [5], text: 'A tree with one node has a root path made of that node alone. The query value 5 is compared with its only label, 0.' },
  'edge-root-only': { example: 'single', expect: [5], text: 'The root is the only ancestor of itself, so a query at the root sees only the root label. Nothing above it can be chosen.' },
  'edge-child-of-root': { example: 'childOfRoot', expect: [7, 1], text: 'A child of the root sees two labels: the root label 0 and its own label 1. For the value 6, label 1 gives 1 XOR 6 = 7.' },
  'edge-chain': { example: 'chain', expect: [3, 2], text: 'In a chain, every earlier node is an ancestor, so the deepest query can use every label on the way down. For value 2 at node 3, label 1 gives 1 XOR 2 = 3.' },
  'edge-sibling-leak': { example: 'siblings', expect: [2], text: 'Node 3 is in a sibling branch, and its label 3 must not join the path to node 2. If it leaked, value 0 would wrongly pick 3 instead of 2.' },
  'edge-shared-node': { example: 'sharedNode', expect: [3, 6], text: 'Two queries can name the same node, and each keeps its own value. Node 3 has the root path 0, 2, 3, so value 1 picks 3 and value 6 picks 6.' },
  'edge-value-bound': { example: 'bound', expect: [63], text: 'Values go up to 63, the largest six-bit number, and the trie walk still uses its full bit width. The root query with value 63 gives 0 XOR 63 = 63.' },
  'edge-zero-value': { example: 'childOfRoot', expect: [7, 1], text: 'A query value of 0 makes each XOR equal to the label itself, so the largest label on the path wins. Node 1 with value 0 gives label 1.' },
}

// Frame phases from the trace, one implementation scene each.
export const implementationScenes = ['enter', 'query', 'leave', 'done']

const PHASE_WHY = {
  enter: 'The walk has just reached this node, so its label joins the trie of the current root path.',
  query: 'The trie holds exactly the labels on this root path, so a greedy bit walk finds the best partner.',
  leave: 'The walk has finished this subtree, so the label must leave the trie before the next sibling.',
  done: 'Every query has been answered, so the answer list is complete.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with parents and queries. parents[i] is the parent of node i, and -1 marks the root. Each query is a pair [node, val].',
  'expected-answer': 'For each query, the answer is the largest XOR between val and a label on the path from the root down to the queried node. The node itself is one of the candidates.',
  'path-rule': 'The candidates for a query are the labels on the root path of its node, including the node. Labels from sibling branches and other subtrees are never candidates. Only the current root path may be used.',
  'root-path-trie': 'A binary trie stores numbers one bit at a time, starting from the highest bit. Inserting each label when the walk enters its node keeps the trie equal to the current root path. A query then checks only labels that are present.',
  'remove-on-leave': 'When the walk leaves a node, its label is removed with a count of minus one. Counts let each removal undo exactly one earlier insertion. That keeps finished branches out of later queries.',
  'greedy-bits': 'For a query value, prefer the opposite bit at each level, because a differing bit adds its place value to the XOR. Take the opposite child only when it still has a live label. Otherwise take the same bit.',
  'walk-each-query': 'The simplest method walks from each queried node up to the root and tries every label on the way. That is correct, and it costs the depth of the node for each query. On a long chain, the depth can approach n, so many queries add up.',
  'trie-of-all-labels': 'Another idea builds one trie of every node label and answers each query from it. That is fast, but it can pick a label from a sibling branch, which is not a candidate. The answers can then be too large.',
  'trie-per-query': 'A trie built from only the root path of each query is correct. Rebuilding that path for every query repeats work the depth-first walk already shares. The shared trie grows and shrinks as the walk moves instead.',
  'chosen-strategy': 'Use a depth-first walk with one counted trie for the current root path. Each node is inserted once and removed once, and each query costs one greedy walk of a few bits. This keeps the shared work and excludes sibling labels.',
}

// The trace beat for an implementation scene: frames whose phase matches the scene id.
// Narration: a fixed reason for the phase, then the frame's own message.
export function getLearningSteps({ scene, run }) {
  if (implementationScenes.includes(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${PHASE_WHY[scene.id]} ${step.message}`, step }))
  }
  if (edgeScenes[scene.id]) {
    const { example, text } = edgeScenes[scene.id]
    const { result } = buildTrace(edgeExamples[example])
    return [{ title: scene.title, narration: `${text} Answers for this example: ${result.join(', ')}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
