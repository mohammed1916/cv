// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  empty: { list: [], x: 3 },
  allBelow: { list: [1, 2, 0], x: 5 },
  allAtLeast: { list: [7, 5, 9], x: 5 },
  equalPivot: { list: [5, 2, 5, 1], x: 5 },
  alreadySplit: { list: [1, 2, 8, 9], x: 5 },
  reversedSides: { list: [8, 9, 1, 2], x: 5 },
  negatives: { list: [-3, 4, -7, 0], x: 0 },
}

// Expected lists for the examples above, checked by the node tests against an independent oracle.
export const edgeAnswers = {
  empty: [],
  allBelow: [1, 2, 0],
  allAtLeast: [7, 5, 9],
  equalPivot: [2, 1, 5, 5],
  alreadySplit: [1, 2, 8, 9],
  reversedSides: [1, 2, 8, 9],
  negatives: [-3, -7, 4, 0],
}

// Which authored example each edge scene draws.
export const EXAMPLE_FOR_SCENE = {
  'edge-empty-list': 'empty',
  'edge-all-below': 'allBelow',
  'edge-all-at-least': 'allAtLeast',
  'edge-equal-to-pivot': 'equalPivot',
  'edge-already-split': 'alreadySplit',
  'edge-reversed-sides': 'reversedSides',
  'edge-negative-values': 'negatives',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASE_BY_SCENE = {
  'impl-start': 'init',
  'impl-compare': 'scan',
  'impl-append-less': 'append_less',
  'impl-append-ge': 'append_ge',
  'impl-join': 'join',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'The input is a linked list of node values and a pivot x. The output is the same nodes in a new order. Every node below x comes first, then every node at least x.',
  'expected-answer': 'Inside each side, nodes keep the order they had in the original list. No value is created or lost. The picture shows the finished chains for the current input.',
  'rule-stable-order': 'The split uses one comparison: is the value below x? A value equal to x belongs to the second side. Within each side, the original left-to-right order must stay the same.',
  'edge-empty-list': 'An empty list has no node to read. Both chains stay empty, and the answer is an empty list.',
  'edge-all-below': 'When every value is below x, every node joins the first chain. The second chain stays empty, so the answer is the original list unchanged.',
  'edge-all-at-least': 'When no value is below x, the first chain stays empty. Joining an empty chain to the second chain leaves the second chain as the answer.',
  'edge-equal-to-pivot': 'A value equal to x is not below x. Those nodes go to the second chain, after every smaller value. Here both copies of 5 move behind 2 and 1.',
  'edge-already-split': 'If the small values already come first, each chain receives its nodes in the same order. The answer equals the input.',
  'edge-reversed-sides': 'If the large values come first, the large nodes are collected in their own chain. The small nodes then come first in the answer, and each side keeps its order.',
  'edge-negative-values': 'Negative values and zero are compared with x like any other integer. With x equal to 0, only negative values are below it, and 0 itself goes to the second side.',
  'two-chains': 'Picture two separate chains, one for each side. Each node is read once and attached to the end of the right chain. At the end, the two chains are joined.',
  'append-keeps-order': 'A node is always attached to the tail of its chain. Nodes reach each chain in the same order they appear in the list. That is why each side keeps its original order.',
  'end-the-chain': 'The last node of the second chain may still point at an old neighbour. Setting its next link to null stops the result from looping or keeping a stale node.',
  'alt-copy-values': 'One approach copies the values into two arrays and then writes them back into the nodes. It is correct and keeps the order. It needs extra memory for every value.',
  'alt-swap-values': 'Another approach swaps values between a left and a right pointer, like a quick partition. It uses no extra memory, but swapping can change the order inside each side. That breaks the stability rule.',
  'alt-two-dummies': 'The third approach relinks the existing nodes into two chains with dummy heads. Each node is visited once, and only a few pointers are added. The order inside each side is kept.',
  'chosen-strategy': 'Relink nodes into two dummy-headed chains, end the second chain, and join them. This takes one pass and constant extra memory. It also keeps each side in its original order.',
}

// Narration for one trace frame: the frame's own message, then its reason.
function narrate(frame) {
  return `${frame.message} ${frame.why ?? ''}`.trim()
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_BY_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: narrate(frame), frame }))
    return [{ title: scene.title, narration: `This step does not run for the current input, so it is skipped. The next scene continues the same trace.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
