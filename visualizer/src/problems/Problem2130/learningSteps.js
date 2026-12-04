// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  twoNodes: [6, 2],
  repeated: [5, 1, 1, 5],
  outermost: [1, 2, 3, 40],
  innerBest: [1, 9, 9, 2],
  maximum: [100000, 2, 5, 100000],
  allMinimum: [1, 1, 1, 1, 1, 1],
}

// Scenes whose beats come from trace frames. The trace uses `phase` as its frame kind.
const FRAME_PHASES = {
  'start': ['start'],
  'pair': ['pair'],
  'move': ['move'],
  'done': ['done'],
}

const TEXT = {
  'input-output': 'The input is the list’s node values in order, as a JSON array of even length from 2 to 40. The output is one number: the largest sum of a twin pair. Each value is an integer from 1 to 100000.',
  'expected-answer': 'The answer is the largest value of node i plus node n minus 1 minus i, taken over every twin pair. Only the pairs matter, so the answer is a single sum rather than a list of sums.',
  'twin-rule': 'Node i and node n minus 1 minus i are twins, so they sit equally far from opposite ends. Every node belongs to exactly one twin pair, and the middle two nodes of a list of length 4 are twins of each other. The list has an even length, so no node is left without a twin.',
  'edge-two-nodes': 'A list with two nodes has one twin pair, which is the whole list. Its sum is the answer, with no comparison needed.',
  'edge-repeated-values': 'Equal values still sit at different positions, so each pair is a separate twin pair. Here both 5s form one pair and both 1s form another, and the answer counts both pairs.',
  'edge-outermost-pair': 'The outermost pair has the largest distance between its nodes, and in this list its sum is also the largest. Scanning inward still checks every pair, so the outer pair is found without special handling.',
  'edge-inner-pair': 'The best pair can sit near the middle. Here the inner pair of 9 and 9 beats the outer pair, so the algorithm must keep the best sum it has seen rather than returning the first sum.',
  'edge-maximum-values': 'Node values can reach 100000, so a single twin sum can reach 200000. The answer must be stored as a plain integer large enough for that sum.',
  'edge-all-minimum': 'When every node is 1, every twin sum is 2, and the answer is 2. Equal sums do not change the best value, so the result stays stable.',
  'edge-odd-length': 'A list with an odd number of nodes has a middle node with no twin, so the input is rejected before any step runs. The answer is only defined for even lengths.',
  'edge-longest-list': 'The longest allowed list has 40 nodes, giving 20 twin pairs. The walk takes 20 paired steps, one for each pair, and never more.',
  'intuition-twins': 'Each node has exactly one twin, so the problem is a set of disjoint pairs. Adding the pairs one by one covers every candidate sum without missing one.',
  'intuition-ends': 'Place one pointer on the first node and one on the last. Each step of the walk moves both pointers inward together, which keeps them as twins at every step.',
  'intuition-best-so-far': 'Keep the largest sum seen so far in a single variable. Each new pair either beats that value or leaves it unchanged, so the variable holds the answer at the end.',
  'alt-copy-array': 'Copy the values into an array first, then pair index i with index n minus 1 minus i. This is correct and easy to read, but the copy uses extra memory proportional to the list length.',
  'alt-pairwise': 'Try every pair of nodes and keep those that are twins. This works, but it checks far more pairs than needed, so the work grows with the square of the list length.',
  'alt-reverse-half': 'Reverse the second half of the list in place, then walk both halves together. This uses constant extra memory, but it changes the list while it is read.',
  'chosen-strategy': 'Walk two pointers inward from both ends and keep the best sum. Each twin pair is visited once, and no extra array is needed, so the work is linear with constant extra space.',
  'start': 'The walk begins with one pointer on the first node and one on the last. Both pointers are at twin positions, so the first sum is a valid candidate.',
  'pair': 'The two pointed nodes are twins. Their sum is a candidate, and the best value is updated if this sum is larger.',
  'move': 'Both pointers step one node toward the middle. They stay twins, so the next pair is again a valid candidate.',
  'done': 'The pointers have crossed, so every twin pair has been visited. The stored best value is the answer.',
}

// Trace-driven beats: each frame that matches the scene's phase becomes one narrated beat.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return [{ title: scene.title, narration: TEXT[scene.id] }]
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: `${TEXT[scene.id]} ${step.message}`.trim(),
        step,
      }))
    }
    return [{ title: scene.title, narration: TEXT[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
