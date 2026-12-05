// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this page, not copied from any problem statement.
// Each value is the [n, edges] shape accepted by buildTrace.
export const edgeExamples = {
  singleNode: [1, []],
  reversedPair: [2, [[1, 0]]],
  isolatedNode: [3, [[0, 1]]],
  tooManyEdges: [3, [[0, 1], [1, 2], [0, 2]]],
  selfLoop: [2, [[0, 0]]],
  duplicateEdge: [4, [[0, 1], [1, 0], [2, 3]]],
}

// Which authored example each edge-case scene teaches.
export const edgeScenes = {
  'edge-single-node': 'singleNode',
  'edge-zero-label': 'reversedPair',
  'edge-direction-ignored': 'reversedPair',
  'edge-isolated-node': 'isolatedNode',
  'edge-too-many-edges': 'tooManyEdges',
  'edge-self-loop': 'selfLoop',
  'edge-duplicate-edge': 'duplicateEdge',
  'edge-right-count-cycle': 'duplicateEdge',
}

// Implementation scenes: each one shows the trace frames of one phase.
const PHASE_SCENES = {
  'impl-count': 'count',
  'impl-init': 'init',
  'impl-find': 'find',
  'impl-join': 'union',
  'impl-cycle': 'cycle',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'The input is a number of nodes n, labelled 0 to n − 1, and a list of undirected edges. The answer is true when those edges form a tree on all n nodes, and false otherwise. Each edge joins two nodes with no direction, so the order of its endpoints does not matter.',
  'expected-answer': 'For the current input, the answer is shown on this scene. A tree on n nodes is connected and has no cycle, and the steps that follow check both facts. The answer is true only when both hold.',
  'rule-tree-shape': 'A tree on n nodes has exactly n − 1 edges and no cycle. Each new edge must join two groups of nodes that were separate before. When both conditions hold, every node is connected to every other.',
  'intuition-edge-count': 'Every edge can join at most two groups into one, so connecting n nodes needs at least n − 1 edges. Too few edges leave some node unreachable. Too many edges must eventually close a cycle.',
  'intuition-merge': 'Start with every node as its own group. Each edge either joins two groups or lands inside a group that already holds both ends. An edge that lands inside one group closes a cycle.',
  'intuition-acyclic-connected': 'When no edge closes a cycle, each accepted edge reduces the number of groups by one. After n − 1 accepted edges only one group remains, so the graph is connected. The edge count and the cycle check together settle the answer.',
  'alt-search-from-root': 'One approach starts a depth-first or breadth-first walk at node 0. If the walk reaches every node, the graph is connected. Combined with an edge count of n − 1, connected means tree.',
  'alt-trim-leaves': 'Another approach repeatedly removes leaves, the nodes that have exactly one edge. A tree shrinks away completely this way, while a graph with a cycle keeps a core that never disappears. This works, but it needs extra bookkeeping for each round.',
  'alt-union-find': 'Union-find keeps each group under one root, so asking whether two nodes are connected becomes a root comparison. Each edge needs at most two root lookups and one merge. This is the strategy the visualizer runs.',
  'chosen-strategy': 'Check the edge count first, because it costs nothing to count. Then run union-find over the edges, and return false at the first edge whose two ends already share a root. If every edge merges cleanly, the graph is a tree.',
}

const EDGE = {
  'edge-single-node': 'A single node with no edges is already a tree. There is nothing to connect and no edge that could form a cycle. The answer is true.',
  'edge-zero-label': 'Labels start at 0, so node 0 is a real node and can be an endpoint. In this two-node example the one edge joins node 1 and node 0. The count is right and no cycle appears, so the answer is true.',
  'edge-direction-ignored': 'Edges are undirected, so the order of the endpoints does not change the connection. The edge written from 1 to 0 joins the same pair as one written from 0 to 1. The answer is still true.',
  'edge-isolated-node': 'Node 2 has no edge at all, so no walk can reach it from the others. Three nodes with one edge is fewer than n − 1 edges, so the count check already fails. The answer is false.',
  'edge-too-many-edges': 'Three nodes with three edges form a triangle. That is more than n − 1 edges, and the triangle contains a cycle. The count check fails first, so the answer is false.',
  'edge-self-loop': 'An edge from a node to itself is a cycle of length one. The edge count is right here, but both ends already share a root before the join. The answer is false.',
  'edge-duplicate-edge': 'The edge between 0 and 1 is listed twice. The second copy joins two nodes that are already in one group, so it closes a cycle. The answer is false even though the count looks right.',
  'edge-right-count-cycle': 'Here the count matches: four nodes and three edges. The repeated edge still closes a cycle, and nodes 2 and 3 never join the group of 0 and 1. The answer is false.',
}

// Trace beats for the implementation scenes: one beat per frame of the phase, or a note when the phase does not run.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id] ?? scene.phase
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: phase === 'cycle' ? 'No edge closes a cycle in this input, so this step does not run.' : scene.title }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
