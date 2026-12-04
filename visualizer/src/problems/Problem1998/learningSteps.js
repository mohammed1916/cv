// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. They are not copied from any problem statement.
export const edgeExamples = {
  single: [7],
  valueOne: [2, 1],
  isolatedPrime: [5, 4, 2],
  sortedDisjoint: [2, 3, 5],
  duplicates: [4, 4, 2],
  chain: [9, 4, 6],
}

// Each requirement scene: the example it teaches, the answer it describes, and its narration.
export const EDGE_SCENES = {
  'edge-single-value': {
    example: 'single', answer: true,
    text: 'A single value is already in its sorted position, so there is nothing to swap. Its only target is itself. The answer is true.',
  },
  'edge-value-one': {
    example: 'valueOne', answer: false,
    text: 'The value 1 has no prime factor, so it joins no group and can only stand where an equal value already is. In [2, 1] position 0 needs 1, and 2 cannot reach it. The answer is false.',
  },
  'edge-isolated-prime': {
    example: 'isolatedPrime', answer: false,
    text: 'The prime 5 shares no factor with any other value, so it forms a group of its own. Position 0 needs the value 2, which sits in the group of 4 and 2. The answer is false.',
  },
  'edge-already-sorted': {
    example: 'sortedDisjoint', answer: true,
    text: 'Values that are already in sorted order need no swaps, even when none of them share a factor. Every position already holds its target. The answer is true.',
  },
  'edge-duplicates': {
    example: 'duplicates', answer: true,
    text: 'Equal values are interchangeable, so a repeated value only has to match its own copy. Both 4s and the 2 share the factor 2, so they form one group. The answer is true.',
  },
  'edge-chain-link': {
    example: 'chain', answer: true,
    text: 'The values 9 and 4 share no prime, yet 6 links them: it carries the factor 3 and the factor 2. Through 6 the prime 2 and the prime 3 become one group. The answer is true.',
  },
  'edge-group-reorder': {
    example: 'chain', answer: true,
    text: 'Inside one group the values may appear in any order, so the group only needs the same multiset of values as its target positions. The group {9, 4, 6} can be rearranged into the sorted order 4, 6, 9. The answer is true.',
  },
  'edge-blocked-position': {
    example: 'isolatedPrime', answer: false,
    text: 'A position is blocked when the value that must go there belongs to a different group. Position 0 is blocked for 5, because its target 2 is in another group. One blocked position is enough. The answer is false.',
  },
}

// Text-only scenes for the problem, intuition, alternatives and selection stages.
const TEXT = {
  'input-output': 'The input is a list of 1 to 12 positive integers, each at most 1000. The answer is true when the list can be sorted by swapping values that share a factor greater than one, and false otherwise.',
  'values-share-prime': 'Two values that share a prime factor can trade places, because a swap needs only a common factor above one. Each prime factor therefore gathers the values that contain it into one group. Values with no factor at all cannot move anywhere.',
  'chains-connect': 'Two values can also be linked through a third value that shares a prime with each of them. Swaps then pass value by value along the chain, so a whole chain forms one group. Union-find records these links without searching every path.',
  'sorted-target': 'The sorted array tells each position which value it must eventually hold. A position is fine when its current value and its target share a group. If every position passes this check, the array can be sorted.',
  'pairwise-gcd': 'One option links every pair of positions whose values have a gcd above one. It is correct, but it compares every pair, so the work grows with the square of the length. For twelve values that is still small, but it does not scale.',
  'prime-union-find': 'Instead of linking values to each other, link the prime factors themselves. Each value then only needs its factors joined, so the work depends on how many factors there are rather than on pairs of values. The same union-find answers the group question for every position.',
  'sort-only': 'Comparing the current array with its sorted copy only accepts arrays that are already sorted. It misses arrays where a swap would fix the order, so it cannot answer the question alone. It is kept only to show why groups are needed.',
  'chosen-strategy': 'Factor each value, union the primes, then check every position against the sorted target through its group. Each value is factored once, and each position is checked once.',
}

const PHASE_NOTE = {
  start: 'The sorted copy is the target, because each position must end up holding the value at that place in sorted order.',
  factor: 'Each prime is a node, and every value joins the primes it contains, so values that share a prime end up in one group.',
  check: 'A position passes when its current value and its target value are equal or sit in the same group.',
  done: 'The loop has finished, so the recorded result is the answer for this input.',
}

const IMPLEMENTATION = new Set(['start', 'factor', 'check', 'done'])

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[scene.id]}`, step }))
  }
  if (EDGE_SCENES[scene.id]) return [{ title: scene.title, narration: EDGE_SCENES[scene.id].text }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
