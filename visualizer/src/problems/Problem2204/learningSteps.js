// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching graphs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
// Each graph has n nodes (0 to n-1) and exactly n edges, connected, with one cycle.
export const edgeExamples = {
  ring: { n: 6, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] },
  longBranch: { n: 7, edges: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 6]] },
  simultaneousLeaves: { n: 7, edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [0, 5], [0, 6]] },
  minimumTriangle: { n: 3, edges: [[0, 1], [1, 2], [2, 0]] },
  twoTails: { n: 6, edges: [[0, 1], [1, 2], [2, 0], [0, 3], [3, 4], [2, 5]] },
  forkedTail: { n: 6, edges: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [3, 5]] },
};

// Which trace phase each implementation scene shows.
export const IMPLEMENTATION_PHASE = {
  'peel-leaves': 'peel',
  'mark-cycle': 'cycle',
  'spread-distances': 'bfs',
  'return-distances': 'done',
};

const WHY = {
  peel: 'A leaf has one neighbour, so it hangs off the cycle and cannot be part of it. Removing it leaves every other node on the cycle connected as before.',
  cycle: 'Only nodes that were never peeled remain. Each remaining node still has at least two neighbours among the remaining nodes, which is what a cycle needs.',
  bfs: 'Every node reached in this step is one edge further from the nearest cycle node than the node it was reached from. The first time a node is reached gives its shortest distance.',
  done: 'The distance list is complete. Cycle nodes show 0, and every other node shows the fewest edges to the cycle.',
};

const FALLBACK = {
  peel: 'No leaf is removed in this input, so the peeling loop makes no change.',
  cycle: 'The cycle is always the set of remaining nodes.',
  bfs: 'Every node is already on the cycle, so no node needs a spreading step.',
  done: 'The distance list is the answer.',
};

const TEXT = {
  'input-output': 'The input is a connected undirected graph with n nodes numbered from 0, plus its list of edges. The graph has exactly one cycle, so it has exactly n edges. The output is one distance for each node.',
  'expected-answer': 'For every node, the answer is the fewest edges needed to reach any node on the cycle. Cycle nodes themselves get 0. A node in a hanging tree gets the number of steps from its tree up to the cycle.',
  'one-cycle-rule': 'Edges are undirected, and no edge joins a node to itself or repeats another edge. The graph is connected with exactly one cycle. Each distance counts edges along the shortest path to the cycle.',
  'leaves-never-cycle': 'A leaf has only one edge, so it cannot lie on a loop. Removing a leaf therefore never removes a cycle node. This is the first clue for finding the cycle.',
  'peel-to-cycle': 'Keep removing leaves until none are left. Whatever remains has every node with at least two neighbours, which is exactly the cycle. Tree branches disappear one layer at a time.',
  'spread-from-cycle': 'Once the cycle is known, each distance is the number of steps from the cycle. A breadth-first search that starts from every cycle node together reaches nodes in layers. The first layer that reaches a node gives its distance.',
  'each-node-search': 'One option starts a search from each node and stops at the first cycle node it meets. That repeats a search for every node. The total work grows quickly as the graph grows.',
  'edge-removal-test': 'Another option removes each edge and checks whether its two ends are still connected. An edge on the cycle stays connected through the rest of the cycle. This is correct, but it repeats a connectivity check for every edge.',
  'peel-and-spread': 'Peeling finds the cycle in one pass over the leaves. One multi-source search then gives every distance. The total work is proportional to the nodes and edges.',
  'chosen-approach': 'Choose peel-then-spread. It finds the cycle without testing each edge, and it computes every distance in one search from the cycle. The cost is one peeling pass plus one breadth-first search.',
  'edge-all-on-cycle': 'Here every node sits on the single cycle, so there is no leaf and peeling removes nothing. Every distance is 0, and the answer is all zeros. Nothing needs to spread outward.',
  'edge-long-branch': 'A triangle with one long path hanging from node 2 is a common shape. The leaf at the end of the path peels first, then the next node becomes a leaf in turn. The node farthest from the cycle has the largest distance.',
  'edge-simultaneous-leaves': 'Three leaves hang from node 0, so all three have degree 1 at the start. They peel in the same pass. The cycle that remains is the same whatever order the leaves are removed in.',
  'edge-minimum-triangle': 'Three nodes joined in a triangle is the smallest valid graph. The triangle is the whole graph, so every node is on the cycle and every distance is 0.',
  'edge-two-tails': 'Two separate tails hang from different cycle nodes, one from node 0 and one from node 2. Each tail is measured from its own attachment point. The two tails do not interact.',
  'edge-forked-tail': 'A single tail splits at node 3 into two leaves. Both leaves peel first, and then node 3 becomes a leaf and peels too. Distances grow by one at each step away from node 2.',
  'edge-wrong-edge-count': 'A graph with one cycle and n nodes has exactly n edges. Any other count cannot have exactly one cycle, so the input check rejects it before any step runs.',
  'edge-disconnected': 'If the nodes split into two parts, some node has no path to the cycle, and its distance would be undefined. The input check requires one connected graph, so this case is rejected.',
};

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASE[scene.id];
  if (phase) {
    if (!run) return [];
    const steps = run.frames.filter(frame => frame.phase === phase);
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[phase]} ${step.message}`.trim(), step }));
    return [{ title: scene.title, narration: FALLBACK[phase] }];
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
