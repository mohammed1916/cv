// Scene-to-beat mapping for the guided story. Pure JS, no JSX, so the node tests can import it directly.

// Six authored teaching inputs. None is copied from a problem statement. Each has 4 to 8 nodes and valid edges.
export const edgeExamples = {
  star: { scores: [6, 9, 4, 7, 3], edges: [[0, 1], [0, 2], [0, 3], [0, 4]] },
  chain: { scores: [2, 5, 8, 3], edges: [[0, 1], [1, 2], [2, 3]] },
  triangle: { scores: [4, 7, 9, 6, 3], edges: [[0, 1], [1, 2], [0, 2]] },
  noEdges: { scores: [7, 2, 9, 4], edges: [] },
  equalScores: { scores: [5, 5, 5, 5], edges: [[0, 1], [1, 2], [2, 3], [3, 0]] },
  hub: { scores: [10, 4, 9, 8, 7, 1], edges: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2]] },
}

// Trace phase each implementation scene draws its beats from.
const PHASE_OF_SCENE = {
  'build-neighbours': 'setup',
  'try-paths': 'try',
  'return-best': 'done',
}

const TEXT = {
  'input-output': 'The input is an object with a score for each node and a list of undirected edges. The output is the largest total score of one path of four distinct nodes, or -1 when no such path exists.',
  'expected-answer': 'The answer is one number: the best total over all valid four-node paths. A path that repeats a node is never allowed, so each node in the path contributes its score once.',
  'path-rule': 'A valid sequence is c - u - v - d, where u and v are joined by an edge and c and d are different neighbours of u and v. All four nodes must be distinct, so the middle edge is the only fixed link.',
  'intuition-middle-edge': 'Every four-node path has a middle edge, the pair in the centre. Trying each edge as that middle pair covers every path exactly once, once per direction.',
  'intuition-endpoints': 'Once the middle edge is fixed, the two end nodes are chosen independently. The only conflict is when both ends choose the same node, or one end picks a node already in the middle.',
  'intuition-top-three': 'A node has many neighbours, but only one end can be chosen from it at a time. If the best three neighbours are kept, at least one of them is free after excluding the other side and the middle pair.',
  'alt-enumerate-paths': 'Trying every ordered sequence of four nodes is correct and simple. Its work grows with the number of possible sequences, which is far too large for the limits.',
  'alt-all-neighbours': 'For each middle edge, try every neighbour of both ends. This is correct, but a hub with many neighbours makes every edge expensive.',
  'alt-top-three': 'Keep only the three highest-scoring neighbours of each node before pairing. A conflict can remove at most two of them, so the best free choice is always in the kept three.',
  'chosen-strategy': 'Keep the top three neighbours per node, then try each edge in both directions. Each edge does at most nine checks, so the total work is linear in the number of edges.',
  'edge-star': 'A star has every edge touching the centre node. Any middle edge then leaves no neighbour for one end that is not the centre, so no four distinct nodes form a path.',
  'edge-one-chain': 'A chain of exactly four nodes gives one path, and it is the only candidate. Its total is the sum of all four scores.',
  'edge-triangle': 'Three nodes joined in a triangle plus one isolated node cannot supply four distinct nodes in a path. The isolated node has no edges, so the answer is -1.',
  'edge-no-edges': 'Without any edges there is no middle pair to try. The loop over edges does nothing, and the answer stays at its starting value of -1.',
  'edge-equal-scores': 'When all scores are equal, every path has the same total. The best value is just four times that score, and ties do not need special handling.',
  'edge-cycle': 'A cycle of four nodes gives a path in several directions. Each middle edge is tried from both ends, so the same total can come from different edges.',
  'edge-shared-neighbour': 'When the two ends of a middle edge share a neighbour, that node cannot fill both ends. The check skips the pair, and the next free neighbour is used instead.',
  'edge-hub-top-three': 'A hub with many neighbours keeps only its three best. The weakest neighbour is dropped before pairing, which is safe because one conflict can remove at most two choices.',
  'walkthrough': 'This scene replays the full trace. Each beat is one state of the algorithm, from building the neighbour lists to returning the best total.',
}

// The beats for one scene. Implementation and walkthrough scenes use the trace frames of the current run.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: scene.title, narration: `${step.message}`.trim(), step }))
  }
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: 'No path of four nodes exists for this input, so this part of the algorithm does not run.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
