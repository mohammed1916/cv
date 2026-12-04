// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { phases } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  pair: [7, -3],
  equal: [4, 4, 4, 4],
  odd: [2, 3, 4, 6],
  zeros: [0, 0, 0, 0],
  negatives: [-5, -2, -9, -1],
  dominant: [20, 1, 2, 3],
}

// Each edge-case scene names the example it shows. The reordering scene reuses the odd example, reversed.
export const edgeSceneInputs = {
  'edge-two-values': edgeExamples.pair,
  'edge-equal-values': edgeExamples.equal,
  'edge-odd-total': edgeExamples.odd,
  'edge-all-zero': edgeExamples.zeros,
  'edge-all-negative': edgeExamples.negatives,
  'edge-dominant-value': edgeExamples.dominant,
  'edge-mixed-signs': edgeExamples.pair,
  'edge-order-independent': [...edgeExamples.odd].reverse(),
}

// Implementation scenes, each drawn from the trace frames of one algorithm phase.
export const phaseForScene = {
  'build-halves': 'start',
  'group-by-size': 'size',
  'closest-partner': 'pair',
  'result': 'done',
}

const TEXT = {
  'input-output': 'The input is an even-length array of integers given as JSON, with 2 to 16 values from -1000 to 1000. The output is one number: the smallest possible absolute difference between the sums of two groups. Each group holds exactly half of the values, and every value joins exactly one group.',
  'expected-answer': 'For a given array, the answer is a single non-negative integer. It comes from the best of all valid splits. The output below shows that answer for the current input.',
  'partition-rule': 'Each value goes into exactly one of two groups, and both groups have the same number of values. The score of a split is the absolute difference of the two group sums. We want the split with the smallest score.',
  'edge-two-values': 'With two values, each group holds exactly one value. The only split puts the values apart, so the answer is the gap between them, even when one value is negative.',
  'edge-equal-values': 'Repeated values make equal sums easy to reach. Here two 4s form each group, so both sums are 8 and the difference is 0.',
  'edge-odd-total': 'When the total is odd, two equal group sums are impossible, so the difference cannot be 0. The smallest difference is at least 1, and it has the same parity as the total.',
  'edge-all-zero': 'Zeros add nothing to any sum, so every split has difference 0. The answer is 0 however the groups are chosen.',
  'edge-all-negative': 'Negative values measure the same way as positive ones, because the difference is taken as an absolute value. The best split balances the sizes of the two negative group sums.',
  'edge-dominant-value': 'One large value can outweigh every other value combined. The best split still has to be checked against every choice, and here the large value sits with the smallest partners.',
  'edge-mixed-signs': 'Positive and negative values can cancel inside a group. The absolute value is taken after the sums are compared, so 7 and -3 give a difference of 10.',
  'edge-order-independent': 'The groups depend on which values they contain, not on where those values sit in the array. Reversing the odd-total example keeps the same answer of 1.',
  'split-halves': 'The array can be cut into two halves of equal length. Each half has at most 8 values, so its subsets are few enough to list. Together the halves still cover every value exactly once.',
  'sizes-matter': 'A group of n values takes c values from the left half and n minus c from the right. Grouping each half’s subset sums by c means we only pair sums that can form a valid group together.',
  'closest-partner-idea': 'For a left sum a, the ideal right sum is as close as possible to total over 2 minus a. Sorted right sums can be searched with binary search, so each left sum needs only a few checks.',
  'brute-force-subsets': 'The direct method lists every group of n values from all 2n values and scores each one. It is correct, but it repeats many sums and does not reuse work between groups.',
  'sorted-greedy': 'A tempting shortcut sorts the array and alternates values between the groups. It is quick, but it can miss the best split, so it is not safe for every input.',
  'sum-table': 'A table of reachable sums records which totals each group size can reach. It works when the values are small, but the table grows with the value range rather than with the array length.',
  'chosen-strategy': 'Split the array into halves, list each half’s subset sums grouped by size, and binary search the closest right partner. Each half has at most 2^8 subsets, far fewer than all groups of the whole array.',
}

// The sentence each algorithm phase contributes to an implementation beat.
const phaseText = Object.fromEntries(phases.map(phase => [phase.id, phase.description]))

// One beat per trace frame for the implementation scenes; a single text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = phaseForScene[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${phaseText[phase]} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `${phaseText[phase]} This input does not reach that phase.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
