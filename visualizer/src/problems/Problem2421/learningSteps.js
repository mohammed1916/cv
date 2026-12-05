// Scene-to-beat mapping for the guided story. Pure JS with no JSX, so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching trees for the edge-case scenes. Values stay in the visualizer's 0 to 5 range.
export const edgeExamples = {
  single: { vals: [4], edges: [] },
  twoEqual: { vals: [2, 2], edges: [[0, 1]] },
  blocked: { vals: [1, 3, 1], edges: [[0, 1], [1, 2]] },
  equalMiddle: { vals: [2, 2, 2], edges: [[0, 1], [1, 2]] },
  zeroStar: { vals: [0, 0, 1, 0], edges: [[0, 1], [0, 2], [0, 3]] },
  distinct: { vals: [1, 2, 3], edges: [[0, 1], [1, 2]] },
}

// Which fixed example each edge-case scene shows.
const EDGE_EXAMPLE = {
  'edge-single-node': 'single',
  'edge-two-equal': 'twoEqual',
  'edge-reverse-once': 'twoEqual',
  'edge-larger-blocks': 'blocked',
  'edge-equal-middle': 'equalMiddle',
  'edge-zero-values': 'zeroStar',
  'edge-star-leaves': 'zeroStar',
  'edge-distinct-values': 'distinct',
}

const EDGE = {
  'edge-single-node': 'A single node is a path whose two ends are the same node. Its ends trivially share a value and there is no middle, so it is always good. In this example the only path is that node, so the answer is 1.',
  'edge-two-equal': 'Two neighbours with equal values form a good path between them, because there is no middle node to exceed the value. Together with the two single-node paths, the answer is 3. The pair is found when the edge joins two groups at that value.',
  'edge-reverse-once': 'The path from node 0 to node 1 and the path from node 1 to node 0 are the same path. Count each pair of endpoints once, so two equal neighbours give one pair, not two. The answer for this tree is still 3.',
  'edge-larger-blocks': 'Both ends of the long path have value 1, but the middle node has value 3. That middle value is larger than the ends, so the path is not good. Only the three single-node paths count, and the answer is 3.',
  'edge-equal-middle': 'A middle node with the same value as the ends is allowed, since the rule only forbids larger values. Every pair in this chain of three equal values is good. The answer is 3 singles plus 3 pairs, which is 6.',
  'edge-zero-values': 'Zero is an ordinary value, and paths between zero-valued nodes through zero-valued nodes are good. A node with value 1 still blocks any path that runs through it. The answer for this tree is 7.',
  'edge-star-leaves': 'Leaves of a star are joined only through the centre node. Two zero-valued leaves form a good path through the zero-valued centre, while the leaf with value 1 cannot pair with them. Here the answer is 7.',
  'edge-distinct-values': 'When every value is different, no two endpoints can match. Only the single-node paths remain, so the answer equals the number of nodes. Here that is 3.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with a list of node values and a list of undirected edges that form a tree. The visualizer accepts up to 10 nodes with values from 0 to 5. The output is the number of good paths, and single nodes count as paths too.',
  'expected-answer': 'For the current input, the answer is the count shown here. It includes every single-node path plus each longer path that meets the rule.',
  'good-path-rule': 'A good path starts and ends on nodes with the same value. Every node strictly inside the path must have a value no larger than that shared value. A path and its reverse are counted once.',
  'max-is-endpoint': 'Inside a good path, no node can be larger than the ends. So the largest value on the path is the shared endpoint value. This is why the path is decided by its top value.',
  'join-by-level': 'If edges are added in order of their larger endpoint, each join happens at the level of the largest value it contains. Before a join, every path inside each group already has values at or below that level. So each new path is only checked once, at its top value.',
  'pair-at-level': 'When two groups join at level v, a node of value v on one side and a node of value v on the other side form a good path through the new edge. Each such pair is counted once. The number of new paths is the product of the two counts of value v.',
  'check-every-pair': 'Walk every pair of nodes, find the path between them in the tree, and keep the pair when the ends match and no middle node is larger. This is simple and correct. However, each pair may need its own walk, so the work grows quickly with the tree size.',
  'sort-and-merge': 'Sort the edges by their larger endpoint value, then merge the groups as each edge arrives. When two groups join at a level, equal top values across them form new good paths. Union-find keeps each merge cheap.',
  'dfs-from-each-value': 'Treat each node as a possible top of a path and search only through nodes with values at most that. Count the matching endpoint pairs found in each search. Each search is simple, but the same nodes may be visited again by many searches.',
  'chosen-strategy': 'Use sorted edges and union-find, and add the pairs of equal top values as groups join. This is the approach the visualization traces step by step. It avoids checking every pair of nodes separately.',
}

// Trace phase behind each implementation scene, with the reason spoken before each frame.
const IMPL_PHASE = { 'impl-setup': 'setup', 'impl-join': 'join', 'impl-done': 'done' }
const REASON = {
  setup: 'Every node alone is a good path, because a single node always qualifies. The running count starts at n, and the edges are sorted by their larger endpoint value.',
  join: 'Each edge joins two groups at its larger endpoint value. Only nodes of that value on both sides can pair up across the new edge.',
  done: 'Every edge has been processed, so the running count holds all good paths. The function returns it as the answer.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPL_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${REASON[phase]} ${step.message}`, step }))
  }
  if (EDGE_EXAMPLE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id], example: EDGE_EXAMPLE[scene.id] }]
  if (scene.id === 'chosen-strategy') return [{ title: scene.title, narration: TEXT[scene.id] }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title, example: scene.id === 'good-path-rule' ? 'blocked' : undefined }]
}

// Answer for an authored example, used by the scenes that state it.
export function answerFor(example) {
  return buildTrace(example).result
}
