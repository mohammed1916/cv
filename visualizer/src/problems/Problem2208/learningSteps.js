// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching examples for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: [9],
  equalPair: [6, 6],
  dominant: [16, 2, 2],
  exactHalf: [5, 5, 5],
  repeated: [20, 1],
  spread: [1, 2, 3],
}

// Trace phase that each implementation scene draws its beats from.
const PHASE_FOR_SCENE = {
  'build-heap': ['start'],
  'halve-top': ['halve'],
  'return-ops': ['done'],
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 8 integers, each from 1 to 20. The answer is the fewest halving operations that reduce the array sum by at least half.',
  'expected-answer': 'Each operation halves one value, so the answer is a count of operations. For the current input, the count is shown below.',
  'halve-rule': 'One operation replaces any single value with half of it. The goal is the smallest count of such operations whose total removed amount reaches half of the original sum.',
  'two-passes': 'The target is fixed at the start: half of the original sum. Every halving adds to a running removed total, and the loop stops as soon as that total reaches the target.',
  'greedy-idea': 'Halving the largest value removes the most sum in one operation. Choosing the largest value at every step is the local choice that removes the most each time.',
  'exhaustive-search': 'Trying every order of halvings is correct, but the number of orders grows very quickly with the number of operations. It is useful only as a check on small inputs.',
  'input-order': 'Halving values in input order ignores their sizes. A small value can be halved before a large one, so this order can need more operations than necessary.',
  'heap-largest': 'A max-heap, halved at each step, is one way to pick the largest value. It keeps the values ordered without re-sorting the whole list each time.',
  'largest-first': 'A max-heap always gives the largest current value in one step. Halving the top and pushing the half back keeps the heap ordered after each operation.',
  'chosen-strategy': 'Use a max-heap, halve the top value, and count operations until the removed total reaches half the sum. Each operation costs a logarithmic heap update.',
  'build-heap': 'Build the max-heap from all values and compute the target. Nothing has been halved yet, so the removed total starts at zero.',
  'halve-top': 'Remove the largest value, halve it, add the removed amount, and push the half back. Then count one operation and check the target again.',
  'return-ops': 'Once the removed total reaches the target, the count of operations is the answer.',
  'walkthrough': 'The full trace runs every operation in order. Use it to check how the heap, the removed total and the count change together.',
}

const EDGE = {
  'edge-single-value': 'One value needs exactly one halving. Halving it removes half of the sum, which is the target, so the count is one.',
  'edge-equal-values': 'Equal values share the work. Each halving removes the same amount, so the largest value is taken in turn until the target is reached.',
  'edge-dominant-value': 'One large value is not always enough. Halving it removes less than the target here, so the next largest value must also be halved.',
  'edge-exact-half': 'The removed total can land exactly on the target. The loop stops when the removed total equals half the sum, not only when it passes it.',
  'edge-repeated-halving': 'The same value can be halved more than once. After it is halved, its half goes back into the heap and may be the next largest value.',
  'edge-fractional-halves': 'Halving an odd value produces a fraction, such as 2.5. The total stays exact as long as the removed amounts are added as numbers, not rounded early.',
  'edge-size-cap': 'The visualizer accepts at most 8 values. With 8 values all at 20, each halving removes 10, so all 8 halvings are needed to reach half the sum.',
  'edge-out-of-range': 'Empty arrays, values below 1, values above 20, and more than 8 values are rejected before any step runs, so no trace is built for them.',
}

// Narration text for a scene that has no trace beat.
export function narrationFor(id) {
  return EDGE[id] ?? TEXT[id] ?? null
}

// Beats for implementation scenes come from the matching trace frames. Other scenes use a text beat.
export function getLearningSteps({ scene, run }) {
  const phases = PHASE_FOR_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
