// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any statement.
export const edgeExamples = {
  onlyOnes: [1, 1, 1],
  squared: [4, 9, 8],
  repeated: [2, 2, 2],
  onesDouble: [1, 2, 2],
  sharedPrime: [6, 10, 15],
  composite: [30],
}

// Expected answers the edge scenes describe. The node test checks each one against the trace.
export const edgeAnswers = {
  onlyOnes: 0,
  squared: 0,
  repeated: 3,
  onesDouble: 4,
  sharedPrime: 3,
  composite: 1,
}

const TEXT = {
  'input-output': 'The input is an array of 1 to 50 integers, each from 1 to 30. The output is how many non-empty subsets have a product that is a product of distinct primes, taken modulo 1000000007. Subsets are chosen by position, so equal values at different positions are different subsets.',
  'expected-answer': 'For the array [1,2,2], the answer is 4. The two 2s give two single-element subsets, and the single 1 can be added to either or left out, doubling the count.',
  'edge-only-ones': 'A subset made only of ones has product 1, which has no prime factors and is not counted. For [1,1,1] every subset is only ones, so the answer is 0. The ones matter only as an optional extra on top of a non-empty prime product.',
  'edge-squared': 'A value with a squared prime factor, such as 4, 8, 9 or 12, can never be part of a good subset. For [4,9,8] every value fails, so the answer is 0.',
  'edge-repeated': 'Equal values are separate choices. For [2,2,2] each single 2 is a good subset, and the pairs and triple are not, since 2 repeats. That gives 3 good subsets.',
  'edge-ones-double': 'Each 1 can be included or left out without changing the product. For [1,2,2] there are 2 good prime subsets, and the single 1 doubles them to 4.',
  'edge-shared-prime': 'Two values that share a prime cannot be in the same subset, because the prime would appear twice. In [6,10,15] each value is good alone, the pairs all share a prime, and the answer is 3.',
  'edge-single-value': 'The value 30 is 2 times 3 times 5, which has no repeated prime. It is good alone, so for [30] the answer is 1. Three distinct primes are fine.',
  'edge-largest-prime': 'Values go up to 30, so the largest prime that can appear is 29. The visualizer lists the ten primes 2 through 29, which covers every prime a value up to 30 can contain.',
  'edge-input-bounds': 'The array must hold between 1 and 50 values, and each value must be a whole number from 1 to 30. Anything else is rejected before the trace starts, so every scene here uses a valid input.',
  'prime-bits': 'Only ten primes can appear in a value up to 30, so a set of used primes fits in ten bits. Each bit records whether one prime is already in the product. Two values can be combined only when their bits do not overlap.',
  'disjoint-combine': 'Two values combine into a good product only when they share no prime. If they share one, the product has a squared factor. So the DP only joins a state with a value whose bit mask does not overlap the state.',
  'ones-free': 'A 1 changes neither the product nor whether it is squarefree. So the answer is the count of prime subsets multiplied by two for every 1 in the input.',
  'brute-force': 'Trying every subset is correct but takes time that doubles with each extra value. With up to 50 values that is far too many subsets to enumerate.',
  'pairwise': 'Checking pairs catches shared primes, but a good subset can have many values. Checking every combination of pairs still grows with the number of subsets, so it does not remove the blowup.',
  'group-by-mask': 'Values with the same prime mask behave alike, so count the copies of each value and combine masks with the DP. This is the same idea as the chosen approach, reached from the grouping side.',
  'chosen-strategy': 'Count each value. Build a DP over the ten prime bits, where each state is a set of used primes, and add each value only to states whose bits do not overlap its mask. Finally sum the non-empty states and double for each 1.',
}

const PHASE_NOTE = {
  start: 'The empty product uses no primes, so it is the one state the DP starts with.',
  value: 'A value joins every state that does not already use one of its primes, and its copies multiply the ways.',
  ones: 'Each 1 can be included or left out, so the count of good prime subsets is doubled once per 1.',
  done: 'The answer is the sum of non-empty prime states, taken modulo 1000000007.',
}

// One beat per trace frame for implementation scenes, keyed by the trace phase id; a text beat for other scenes.
export function getLearningSteps({ scene, run }) {
  if (['start', 'value', 'ones', 'done'].includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_NOTE[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: 'No value in this input adds a new prime mask, so this phase has no step to show.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
