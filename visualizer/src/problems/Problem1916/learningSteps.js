// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Small authored trees, written as prevRoom arrays (prevRoom[0] = -1, prevRoom[i] is the parent of room i).
export const edgeExamples = {
  single: [-1],
  chain: [-1, 0, 1, 2],
  star: [-1, 0, 0, 0, 0],
  reversed: [-1, 2, 0],
  fork: [-1, 0, 0, 2],
  highParent: [-1, 3, 3, 0],
}

// One requirement scene per edge case. Each scene names its example and the one sentence that explains it.
export const edgeCases = [
  { id: 'edge-one-room', title: 'Edge case: one room', input: edgeExamples.single, note: 'A single room has nothing to wait for, so there is exactly one build order.' },
  { id: 'edge-two-rooms', title: 'Edge case: two rooms', input: edgeExamples.chain.slice(0, 2), note: 'Room 1 must wait for room 0, so the only order is 0 then 1.' },
  { id: 'edge-chain', title: 'Edge case: a chain', input: edgeExamples.chain, note: 'In a straight chain each room is the only child of the one before it, so the order is forced.' },
  { id: 'edge-star', title: 'Edge case: a star from the root', input: edgeExamples.star, note: 'Every leaf only waits for room 0, so the leaves can be built in any order after it.' },
  { id: 'edge-two-siblings', title: 'Edge case: two siblings', input: edgeExamples.star.slice(0, 3), note: 'Two siblings under room 0 can be built in either order, so there are two orders.' },
  { id: 'edge-parent-after-child', title: 'Edge case: parent index after child index', input: edgeExamples.reversed, note: 'Room 1 has parent 2, so a larger room number can still be the parent and must come first.' },
  { id: 'edge-two-level-fork', title: 'Edge case: a fork two levels deep', input: edgeExamples.fork, note: 'Room 2 has a child, so room 3 can only come after room 2, which leaves three valid orders.' },
  { id: 'edge-high-index-parent', title: 'Edge case: a parent with a high index', input: edgeExamples.highParent, note: 'Room 3 is the child of room 0 and the parent of two rooms, so its subtree must stay after room 0.' },
]

const TEXT = {
  'input-output': 'The input is a prevRoom array where room 0 is the root and every other room names its parent. The answer is the number of orders that build every parent before its children, modulo 1000000007.',
  'expected-answer': 'The answer depends only on the shape of the tree, not on the room numbers themselves. Each order is one valid sequence of all the rooms.',
  'parent-first': 'A room can be built only after its parent. That single rule is the whole constraint, so each subtree is built as one block in the order. Children are free to interleave with each other.',
  'subtree-size': 'The subtree size of a room counts that room and every room below it. Those rooms all wait for it, so the size is the number of rooms that must come after it.',
  'interleave-count': 'When two subtrees are built side by side, their rooms can be interleaved in many ways. Counting those interleavings is what produces the factorial and size terms.',
  'enumerate-orders': 'Trying every order checks every valid sequence one at a time. It is correct for tiny trees, but the number of orders grows far too fast for a tree with up to 10 to the fifth rooms.',
  'dp-over-subsets': 'A bitmask over the built rooms counts the states of each prefix. It handles any tree shape, but it needs a state for every subset of rooms, which is too many.',
  'merge-child-counts': 'Each child contributes its own number of orders, and two children are merged with a binomial coefficient for the interleavings. This works, but it needs the binomials for every subtree.',
  'chosen-formula': 'The number of orders is n factorial divided by the product of all subtree sizes. Each division by a subtree size removes the duplicate orders inside that subtree.',
}

const FRAME_NOTE = {
  sizes: 'Every room in this subtree must be built after it, so the subtree size is the count of rooms that depend on it.',
  divide: 'Each subtree contributes one division, so dividing by its size removes the duplicate orders inside it.',
  done: 'This is the number of distinct build orders, reduced modulo 1000000007.',
}

// Implementation scenes take their beats from the trace frames with the same phase id.
// The 'order' phase has no frame in the trace, so it describes the prerequisite map from the input instead.
export function getLearningSteps({ scene, run }) {
  if (edgeCases.some(c => c.id === scene.id)) {
    const edge = edgeCases.find(c => c.id === scene.id)
    const { result } = buildTrace({ prevRoom: edge.input })
    return [{ title: scene.title, narration: `${edge.note} For ${JSON.stringify(edge.input)} the answer is ${result}.` }]
  }
  if (scene.id === 'order') {
    if (!run) return []
    const n = run.input.prevRoom.length
    return [{ title: scene.title, narration: `The prerequisite map gives the parent of each room. Room 0 has no prerequisite, so it is built first. This input has ${n} rooms, and every other room waits for its parent.` }]
  }
  if (FRAME_NOTE[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: `${step.message} ${FRAME_NOTE[scene.id]}`, step }))
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For the current input the answer is ${run.result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
