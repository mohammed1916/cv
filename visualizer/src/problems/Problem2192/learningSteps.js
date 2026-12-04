// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs, not taken from any problem statement. Expected answers come from buildTrace.
export const edgeExamples = {
  noEdges: { n: 2, edges: [] },
  single: { n: 1, edges: [] },
  chain: { n: 3, edges: [[0, 1], [1, 2]] },
  diamond: { n: 4, edges: [[0, 1], [0, 2], [1, 3], [2, 3]] },
  mergingSources: { n: 4, edges: [[1, 2], [0, 2], [2, 3]] },
  eightNodes: { n: 8, edges: [[0, 4], [1, 4], [4, 5], [2, 6], [5, 7], [6, 7], [3, 7]] },
}

// The example each edge-case scene demonstrates.
export const EXAMPLE_FOR = {
  'edge-no-edges': 'noEdges',
  'edge-single-node': 'single',
  'edge-chain': 'chain',
  'edge-diamond': 'diamond',
  'edge-merging-sources': 'mergingSources',
  'edge-sorted-output': 'mergingSources',
  'edge-largest-graph': 'eightNodes',
}

export function listText(lists) {
  return lists.map((list, v) => `${v}: ${list.join(', ') || 'none'}`).join('; ')
}

const exampleResult = key => listText(buildTrace(edgeExamples[key]).result)

// Implementation scenes map to trace phases. Frames carry `phase` (and `kind` when a trace adds one).
const FRAME_PHASE = { sources: 'start', propagate: 'process', result: 'done' }

const PHASE_WHY = {
  start: 'Before any propagation, the queue must hold every node that has no parents.',
  process: 'A node leaves the queue only after all of its parents were handled, so its list is final.',
  done: 'Once the queue is empty, every node has been handled exactly once.',
}

const FALLBACK = {
  sources: 'This run has no source node in the trace. Every valid input has at least one node with no parents, so this is unusual.',
  propagate: 'This input has no edges, so there is nothing to pass on. Every node stays with an empty ancestor list.',
  result: 'This run has no finished result frame. The lists are shown in the algorithm state instead.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with n, the number of nodes labelled 0 to n-1, and edges, a list of [u, v] pairs meaning u is a parent of v. The output is, for each node, the sorted list of all its ancestors. The graph has 1 to 8 nodes and must be acyclic.',
  'expected-answer': 'Each node gets its own ancestor list, sorted in ascending order. A node with no parents has an empty list.',
  'ancestor-rule': 'An ancestor of node v is any node u with a directed path from u to v. Parents count, and so do parents of parents. A node is never its own ancestor in this problem.',
  'reach-backwards': 'An ancestor of a node is any node that reaches it by following edges forward. Equivalently, walk the edges backwards from the node and collect everything you find. The problem asks for that whole set for every node.',
  'parents-first': 'Order the nodes so that every parent comes before its children. When a node is processed, its ancestor list is already complete, because all of its parents were processed earlier. That ordering is what makes one pass enough.',
  'inherit-set': 'A child gets its parent’s ancestors plus the parent itself. Passing one parent’s list along an edge gives the child everything reachable that way. A set keeps a node once, even when two paths reach it.',
  'pairwise-search': 'For each node, search backwards through its parents until nothing new appears. This is direct and easy to check by hand. It repeats the same walk for every node, so shared parts of the graph get revisited.',
  'transitive-closure': 'Build a reachability table for every pair of nodes and extend paths through each middle node. It answers any pair question, but it costs about n cubed steps whatever the edges are. It does not use the order the edges already give.',
  'forward-propagation': 'Process nodes in topological order and push each node’s set to its children. Each node is finished before anything reads it, so no list is revised later. This is the approach the visualizer uses.',
  'chosen-strategy': 'Use topological propagation: process nodes in order and pass each set along the outgoing edges. Each node is finished before it is handed on, so nothing is revised. Each edge costs one set union, which is at most n elements.',
}

const EDGE = {
  'edge-no-edges': () => [
    'With no edges, every node is a source with no parents.',
    'A source has no ancestors, so its list stays empty and nothing is passed on.',
    `Example result: ${exampleResult('noEdges')}.`,
  ],
  'edge-single-node': () => [
    'A graph with one node has nothing that can reach it.',
    'The only node starts the queue, and its ancestor list is empty.',
    `Example result: ${exampleResult('single')}.`,
  ],
  'edge-chain': () => [
    'In the chain 0 → 1 → 2, node 1 inherits node 0, and node 2 inherits both 0 and 1.',
    'Each list is the parent’s list plus the parent itself, so the lists grow along the chain.',
    `Example result: ${exampleResult('chain')}.`,
  ],
  'edge-diamond': () => [
    'In a diamond, node 3 is reached from node 1 and from node 2, and both come from node 0.',
    'Node 0 reaches node 3 along two paths, but it appears in the list only once.',
    `Example result: ${exampleResult('diamond')}.`,
  ],
  'edge-merging-sources': () => [
    'Here nodes 0 and 1 are both sources, and both are parents of node 2.',
    'Node 2 gets both sources, and node 3 inherits the combined list from node 2.',
    `Example result: ${exampleResult('mergingSources')}.`,
  ],
  'edge-sorted-output': () => [
    'The edge [1, 2] is listed before [0, 2], so node 1 reaches node 2 first.',
    'Lists are still printed in ascending order, so the answer does not depend on the edge order.',
    `Example result: ${exampleResult('mergingSources')}.`,
  ],
  'edge-largest-graph': () => [
    'The visualizer caps the graph at 8 nodes, and the same rule applies to every node.',
    'Node 7 has three parents, and its list collects the ancestors of all of them.',
    `Example result: ${exampleResult('eightNodes')}.`,
  ],
  'edge-cycle-rejected': () => [
    'A cycle has no topological order, so the ancestor rule has no starting point.',
    'The input check rejects any cycle, including a self loop such as [1, 1].',
    'A pair such as [0, 1] together with [1, 0] is rejected before any step runs.',
  ],
}

// Narration for one trace frame: the reason, the frame's own message, and the queue after it.
function narrate(step) {
  const queue = step.queue?.length ? step.queue.join(', ') : 'empty'
  return `${PHASE_WHY[step.phase]} ${step.message} Queue now: ${queue}.`
}

// One beat per matching trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (FRAME_PHASE[id]) {
    const phase = FRAME_PHASE[id]
    const steps = (run?.frames ?? []).filter(frame => (frame.kind ?? frame.phase) === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: narrate(step), step }))
    return [{ title: scene.title, narration: FALLBACK[id] }]
  }
  if (id === 'input-output' && run?.input) {
    return [{ title: scene.title, narration: `${TEXT[id]} For the current input, n is ${run.input.n} and there are ${run.input.edges.length} edge(s).` }]
  }
  if (id === 'expected-answer' && run?.result) {
    return [{ title: scene.title, narration: `${TEXT[id]} For the current input, the answer is ${listText(run.result)}.` }]
  }
  if (EDGE[id]) return [{ title: scene.title, narration: EDGE[id]().join(' ') }]
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
