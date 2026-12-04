// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching graphs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  sharedSource: { n: 3, edges: [[0, 1, 2], [1, 2, 3]], src1: 0, src2: 1, dest: 2 },
  unreachable: { n: 3, edges: [[0, 1, 4]], src1: 0, src2: 2, dest: 1 },
  destIsSource: { n: 3, edges: [[2, 1, 3], [1, 0, 2]], src1: 0, src2: 2, dest: 0 },
  sameSources: { n: 3, edges: [[0, 1, 1], [1, 2, 2]], src1: 0, src2: 0, dest: 2 },
  meetAtDest: { n: 4, edges: [[0, 2, 1], [1, 3, 2], [2, 3, 4]], src1: 0, src2: 1, dest: 3 },
  sharedTail: { n: 5, edges: [[0, 2, 1], [1, 2, 4], [2, 3, 2], [3, 4, 1]], src1: 0, src2: 1, dest: 4 },
}

// One narrated beat per phase description, plus the frame's own message.
const PHASE_TEXT = {
  from1: 'Run Dijkstra from the first source. Each distance is final once its node is settled, so later edges cannot shorten it.',
  from2: 'Run the same search from the second source. Its distances are the second legs for every possible merge node.',
  toDest: 'Run Dijkstra on the reversed graph from dest. This gives the cost of reaching dest from every node in the original graph.',
  meet: 'Try this node as the merge point. Its three legs add to one total, and the smallest total seen so far is kept.',
  done: 'The best total over all merge nodes is the answer. If no node can serve both sources and reach dest, the answer is -1.',
}

const TEXT = {
  'input-output': 'The input is a directed graph with n nodes, weighted edges, two sources and one destination. The output is the smallest total edge weight of a subgraph in which both sources can reach dest, or -1 when none exists. This visual keeps graphs small, with at most 7 nodes and weights from 1 to 9.',
  'expected-answer': 'For the current graph, the answer is the cheapest total on the final step. That total is a sum of three legs that meet at one node. The scan keeps whichever merge node gives the smallest sum.',
  'two-routes-rule': 'Both required routes end at the same destination, so they can share a final stretch. The routes may join at some node p, then travel together from p to dest. The whole question becomes choosing the best node p.',
  'merge-point': 'Think of the two routes as two streams that meet at a junction p and then flow together to dest. Before the junction they are separate, and after it they share one road. So the cheapest subgraph is three legs: src1 to p, src2 to p, and p to dest.',
  'three-legs': 'Each leg should be as cheap as possible, so each one is a shortest-path search. For a fixed p, the cost is the sum of its three legs. Trying every p and keeping the smallest sum gives the answer.',
  'reverse-graph': 'We need the cost of reaching dest from every node, but the search naturally starts from a source. Reversing every edge turns "reach dest" into "start at dest", so one ordinary search finds all of those legs.',
  'all-subsets': 'A brute-force method tries every subset of edges and keeps the cheapest subset in which both sources reach dest. It is always correct, but the number of subsets doubles with each edge. It only works for tiny graphs.',
  'pairs-of-routes': 'Another idea is to enumerate pairs of routes, one from each source to dest, and add their weights. Routes can overlap, and removing the overlap correctly is easy to get wrong. The number of simple routes can also grow very fast.',
  'all-pairs-table': 'Floyd-Warshall computes the shortest distance between every pair of nodes, which contains all the legs we need. It costs about n cubed steps even when only three starting points matter. The three-search plan does less work for this question.',
  'chosen-strategy': 'Use three single-source shortest-path searches and one scan over the merge nodes. The visual uses a simple version of Dijkstra that is easy to follow. The full solution would use a heap for the same result.',
}

const EDGE = {
  'edge-source-on-route': 'The second source already lies on the first source\'s route. Its own leg from the meeting point costs nothing, so the two routes simply join at that source.',
  'edge-unreachable-source': 'Here the second source has no outgoing edge that reaches dest. No subgraph can let it reach dest, so the answer is -1.',
  'edge-dest-is-source': 'The destination can also be one of the sources. The first route is then empty, and only the second source needs a path to dest.',
  'edge-same-sources': 'Both sources can be the same node. The two routes are identical, so the best merge point is the source itself.',
  'edge-meet-at-dest': 'The two routes may meet only at dest. Their legs to the merge point add up, and the leg from dest to itself costs nothing.',
  'edge-shared-tail': 'The two routes join in the middle and share a tail to dest. The shared tail is counted once in the cheapest choice of merge node.',
  'edge-no-meeting-node': 'Sometimes no single node can be reached from both sources and still reach dest. Then no merge point produces a finite total, and the answer is -1.',
  'edge-minimum-size': 'The smallest graph this visual allows has three nodes. Even then the three-leg rule applies, and the merge point can be any of the three nodes.',
}

const EDGE_EXAMPLE = {
  'edge-source-on-route': 'sharedSource',
  'edge-unreachable-source': 'unreachable',
  'edge-dest-is-source': 'destIsSource',
  'edge-same-sources': 'sameSources',
  'edge-meet-at-dest': 'meetAtDest',
  'edge-shared-tail': 'sharedTail',
  'edge-no-meeting-node': 'unreachable',
  'edge-minimum-size': 'sharedSource',
}

// Implementation scenes map to trace phases; the edge scenes use a fixed example.
const IMPLEMENTATION = new Set(['from1', 'from2', 'toDest', 'meet', 'done'])

export function edgeResult(id) {
  return buildTrace(edgeExamples[EDGE_EXAMPLE[id]]).result
}

export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${PHASE_TEXT[scene.id]} This phase has no steps for the current graph.` }]
  }
  if (EDGE[scene.id]) {
    const example = edgeExamples[EDGE_EXAMPLE[scene.id]]
    const answer = edgeResult(scene.id)
    return [{ title: scene.title, narration: `${EDGE[scene.id]} For that graph, the answer is ${answer}.`, example }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
