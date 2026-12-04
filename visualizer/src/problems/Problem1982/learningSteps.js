// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. Each is written for this visual, not copied from a statement.
export const edgeExamples = {
  zeros: { n: 3, sums: [0, 0, 0, 0, 0, 0, 0, 0] },
  negative: { n: 2, sums: [-2, 0, 1, 3] },
  repeated: { n: 2, sums: [0, 2, 2, 4] },
}

// Recovered array for one authored example, computed by the same trace the walkthrough uses.
export function recoverExample(example) {
  return buildTrace(parseInput(JSON.stringify(example))).result
}

// Implementation scenes take their beats from the trace frames with the same phase id.
const IMPLEMENTATION_NOTES = {
  start: 'Sorting puts the smallest sum first, so the smallest candidate for an element is easy to read off. The number of elements still to recover is tracked alongside the list.',
  try: 'A guess x is tested by pairing each sum s with s + x; a sum that has no partner rules the guess out. A guess that survives gives the half that describes the other elements.',
  accept: 'The accepted guess becomes one element of the answer, and the half replaces the list for the next level with one fewer element.',
  done: 'Every accepted guess is part of the answer, so the recovered elements are reported together.',
}

const TEXT = {
  'input-output': 'The input is the element count n and all 2^n subset sums, given as JSON. The output is one array of n integers whose subset sums are exactly that multiset.',
  'expected-answer': 'Any array with the same multiset of subset sums is a valid answer. The visualizer lists the recovered elements in sorted order.',
  'rule-pairs': 'Every subset either leaves out an element x or includes it. So each sum s that does not use x has a partner s + x that does, and the two lists pair up exactly.',
  'rule-any-answer': 'Reordering the elements does not change any subset sum, so every ordering of a valid array is also valid. The visual lists the recovered elements in sorted order only for display.',
  'rule-zero-sum': 'The empty subset always has sum 0, so 0 must appear in the input. The half kept for the other elements still contains 0, since their empty subset also sums to 0.',
  'rule-size': 'An array of n elements has 2^n subsets, so the input must list exactly 2^n sums. A list of any other length cannot come from an array of n elements.',
  'rule-limits': 'This visual accepts n from 1 to 8 and sums between -10000 and 10000. Those limits keep the trace short enough to inspect every guess.',
  'pair-shift': 'Pick any element x. Each sum that leaves x out is matched with the same sum plus x, which leaves x in. Peeling these matched pairs off the list leaves the sums of the other elements.',
  'peel-smallest-end': 'For a positive guess, the smallest remaining sum has to be the one that leaves x out, because its partner is larger. Peeling from the smallest end therefore finds the pairs in order.',
  'zero-belongs-to-half': 'The sum 0 is the empty subset, and it survives into the half for the other elements. Checking that 0 is present is a quick way to see whether a guess can be the right size.',
  'brute-search-arrays': 'The brute idea tries every array of n values drawn from the sums and compares subset sums. It is correct, but the number of candidate arrays grows fast with n, so it is only a baseline.',
  'gap-pruned-guesses': 'The two smallest sums differ by the smallest magnitude among the elements. Using that gap cuts the guesses for the first element down to two values, although it still needs a check.',
  'verify-by-generating': 'A candidate array can be checked by building all of its subset sums and comparing the sorted lists. This verifies a finished answer, but building 2^n sums for every guess costs more than peeling pairs.',
  'chosen-strategy': 'Guess an element from the sums, peel the pairs, and recurse on the half. The first guess that peels cleanly is kept, which needs no backtracking beyond the loop over guesses.',
  'edge-zero-elements': 'If every element is zero, every subset sum is zero, so the input is a run of zeros. The guess 0 pairs each sum with itself, and each zero is accepted with an even count.',
  'edge-negative-elements': 'For a negative guess, each pair is written as value and value + x with the larger value kept. The kept half is the upper element of every pair, so the recursion still sees the sums of the other elements.',
  'edge-repeated-elements': 'Repeated positive elements make repeated sums, and the count map keeps every copy. A value that appears twice must be peeled twice, so the multiplicity survives into the answer.',
}

const IMPLEMENTATION_PHASES = new Set(['start', 'try', 'accept', 'done'])

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASES.has(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({
      title: scene.title,
      narration: `${step.message} ${IMPLEMENTATION_NOTES[scene.id]}`,
      step,
    }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
