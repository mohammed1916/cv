// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching trees (level-order arrays) for the edge-case scenes. They are written for this lesson,
// not copied from any problem statement.
export const edgeExamples = {
  empty: [],
  single: [7],
  oneChild: [4, 6],
  chain: [1, null, 2, null, 3],
  lopsided: [5, 3, 9, null, null, 1, 8, null, null, 2],
  balanced: [6, 2, 8, 1, 3, 7, 9],
}

// Expected minimum depths for the trees above, checked by the node tests against a separate oracle.
export const edgeAnswers = {
  empty: 0,
  single: 1,
  oneChild: 2,
  chain: 3,
  lopsided: 2,
  balanced: 3,
}

// Which authored tree each edge-case scene draws. The rejected-input scene has no run.
export const EDGE_SCENES = {
  'edge-empty-tree': 'empty',
  'edge-single-node': 'single',
  'edge-root-one-child': 'oneChild',
  'edge-depth-counts-nodes': 'oneChild',
  'edge-long-chain': 'chain',
  'edge-shallow-leaf': 'lopsided',
  'edge-full-tree': 'balanced',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const TRACE_SCENE_PHASES = {
  'impl-start': 'init',
  'impl-visit': 'visit',
  'impl-leaf': 'leaf',
  'impl-one-child': 'missing_child',
  'impl-two-children': 'compare',
  'impl-return': 'return',
  'impl-finish': 'done',
}

const TEXT = {
  'input-output': 'The input is a binary tree written as a level-order array, where null marks an empty slot. The output is one number: how many nodes lie on the shortest route from the root down to a leaf. An empty tree has no route, so its answer is 0.',
  'expected-answer': 'The expected answer for the current tree is shown below, with the leaf that ends the shortest route. Depth counts nodes, so a route of root and one leaf has depth 2. Only routes that end at a leaf are considered.',
  'rule-leaf-ends-route': 'A leaf is a node with no children at all. A route only ends at a leaf, so a node with one child is never the end of a route. The answer is the node count of the shortest such route.',
  'edge-empty-tree': 'An empty array means there is no tree. There is no route to measure, so the answer is 0. The search loop never starts.',
  'edge-single-node': 'A tree with only a root has one route made of that single node. The root is itself a leaf here. The answer is 1.',
  'edge-root-one-child': 'This root has a left child but no right child. The empty right side is not a route, so it cannot give depth 1. The only route goes through the child, so the answer is 2.',
  'edge-depth-counts-nodes': 'Depth counts the nodes on the route, not the edges between them. The route from the root to its child has two nodes and one edge. The answer is therefore 2, not 1.',
  'edge-long-chain': 'Every node in this chain has only a right child. No node except the last one is a leaf, so the only route runs the full length. The answer is the length of the chain, 3.',
  'edge-shallow-leaf': 'One side of this tree goes much deeper than the other. The left child of the root is already a leaf, so that short route wins. The deeper routes on the right do not change the answer of 2.',
  'edge-full-tree': 'In a full tree every leaf sits on the bottom level. All routes have the same length, so any of them gives the answer. Here that is 3 nodes.',
  'edge-rejected-input': 'A level-order array that starts with null but has later values describes children with no parent. The input check rejects it before the trace starts. No scene step runs for that case.',
  'intuition-leaf-ends-route': 'Walk down from the root and stop only where a node has no children. That node closes one route, and its depth is a candidate answer. The smallest candidate is the result.',
  'intuition-missing-side': 'When a node has exactly one child, the empty side is not a route at all. Taking 0 from that side would report a route that does not exist. So a one-child node follows only the child that exists.',
  'intuition-shorter-child': 'A node with two children gets a depth back from each side. The shorter of the two is the best route through this node. Adding one for the node itself gives the depth it returns to its parent.',
  'alt-min-of-both': 'A tempting shortcut returns one plus the smaller of the two child depths for every node. With a missing child that side reports 0, so a one-child node looks like a leaf. This gives a wrong, too small answer.',
  'alt-level-order': 'A level-order search visits the tree one level at a time. The first leaf it meets sits on the shallowest level, so the search can stop there. It may visit fewer nodes, but it keeps a whole level in memory.',
  'alt-recursive-depth': 'The recursive method asks each node for the shortest route below it. Leaves return 1, one-child nodes follow their only child, and two-child nodes take the shorter side. Every node is handled once.',
  'chosen-strategy': 'The recursive depth method is chosen because each rule is local to one node and easy to check. It visits each node once, so the work grows with the tree size. The rest of the scenes follow this method on the current tree.',
}

// Trace beat narration: the frame's reason, then its message.
function narrate(frame) {
  return `${frame.why ?? ''} ${frame.message}`.trim()
}

const FALLBACK = {
  'impl-leaf': 'The current tree has no nodes, so no leaf is reached. This step does not run for this input.',
  'impl-one-child': 'No node in the current tree has exactly one child, so this step does not run. The two-child and leaf rules cover every node here.',
  'impl-two-children': 'No node in the current tree has two children, so this step does not run. Every node either has one child or is a leaf.',
  'impl-visit': 'The current tree is empty, so no node is visited. The search goes straight to the result.',
  'impl-return': 'No node in the current tree returns from its children, so this step does not run. A tree with only a root or no nodes needs no comparison.',
}

// One beat per real trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_SCENE_PHASES[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: narrate(frame), frame }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? `This step does not run for the current input. The next scene continues the same trace.` }]
  }
  const example = EDGE_SCENES[scene.id]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title, ...(example ? { example } : {}) }]
}
