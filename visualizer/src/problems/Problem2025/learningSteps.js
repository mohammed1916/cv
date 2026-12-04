// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed teaching inputs, authored here (not copied from any problem statement). Each is { nums, k }.
export const edgeExamples = {
  keepOriginal: { nums: [5, 1, 4], k: 9 },
  oneSplit: { nums: [4, 4], k: 1 },
  noBalance: { nums: [1, 2, 4], k: 9 },
  sameValue: { nums: [3, 1, 3, 5], k: 3 },
  negativeK: { nums: [-2, 2, -2, 2], k: -2 },
  zeroRun: { nums: [0, 0, 0], k: 0 },
}

// The answer this algorithm returns for one input (keep the array, or change one value to k).
export function answerFor(input) {
  return buildTrace(input).result
}

// Imbalance of every split p (1 to n-1): twice the left sum minus the total. A split is balanced at 0.
export function pivotRows(nums) {
  const total = nums.reduce((sum, v) => sum + v, 0)
  const rows = []
  let left = 0
  for (let p = 1; p < nums.length; p++) {
    left += nums[p - 1]
    rows.push({ p, left, imbalance: 2 * left - total })
  }
  return rows
}

// Requirement and explanation text, one beat per scene. Authored for this visualizer.
const TEXT = {
  'input-output': 'The input is a JSON object with an integer array nums and an integer k. Each value is a whole number from -100 to 100, and nums has 2 to 30 values. The output is one whole number: the most split points that can be balanced after changing at most one value to k.',
  'expected-answer': 'The answer counts split points, so it is never negative and never more than the number of values minus one. Keeping the array as it is always counts as a choice, so the answer is at least the count for the original array. The scene shows the answer this method returns for the current input.',
  'change-rule': 'A split point p sits between the value before it and the value at it, and it is balanced when the sum to its left equals the sum from p onward. You may replace one value with k, and that one choice can change which splits are balanced. The goal is the largest number of balanced splits over the original array and every single replacement.',
  'pivot-balance': 'A split is balanced when its left sum equals its right sum. The two sides add up to the total, so this is the same as the left sum being exactly half the total. Every number here is an integer, so the test is exact.',
  'difference-view': 'Define the imbalance of split p as twice its left sum minus the total. A split is balanced exactly when its imbalance is zero. Storing imbalances instead of two sums per split makes the effect of a change easier to follow.',
  'shift-rule': 'Replacing index i with k changes the total by delta, which is k minus the old value. Splits at or before i keep their left sum but see the total change, so their imbalance moves by minus delta. Splits after i include the changed value on their left, so their imbalance moves by plus delta.',
  'recount-everything': 'The most direct method replaces each index in turn, then recounts every split from scratch. It is easy to check, but each recount repeats sums that did not change. For n values this costs roughly n cubed steps when the sums are added up each time.',
  'scan-splits': 'For each replacement, the method applies the shift rule to every split and counts the ones that become zero. The prefix sums are built once, so each change needs one pass over the splits. This costs about n squared steps in total for this visualization.',
  'difference-map': 'A map from imbalance to the number of splits with that imbalance lets each change be counted with a lookup, so the total work can fall to about n steps. The map is updated as the replaced index moves across the array. It is faster, but the bookkeeping is harder to follow step by step.',
  'chosen-strategy': 'This visualization builds prefix sums, computes each split imbalance once, and then scans the splits for each single change. With at most 30 values the scan is small, and every step can be traced against the array. The difference map is faster, but it hides the per-split work this story is meant to show.',
}

// Each edge case has its own scene. Examples reuse the fixed inputs above.
const EDGE = {
  'edge-keep-original': 'In [5, 1, 4], the split after the first value is already balanced, because 5 equals 1 plus 4. The best answer is one, so no single replacement adds a second balanced split. Keeping the array is the best choice here.',
  'edge-one-split': 'With two values there is only one split point, so the answer can be at most one. Here the two values are already equal, so the original array has that one balanced split. The answer is one.',
  'edge-no-balance': 'In [1, 2, 4], no split is balanced in the original array, and no single replacement balances one either. The answer is zero. A method must return zero, not fail, when no split can be balanced.',
  'edge-same-value': 'In [3, 1, 3, 5] with k = 3, replacing a 3 with 3 changes nothing. A replacement by an equal value leaves every imbalance as it was, so that choice repeats the original count. Such a choice never adds a balanced split by itself.',
  'edge-negative-k': 'The replacement value can be negative, and the shift rule does not change. For [-2, 2, -2, 2] with k = -2, the best single choice gives two balanced splits. Negative values need no separate case, because sums and differences work the same way.',
  'edge-zero-run': 'When every value is zero, the total is zero and every split has a left sum of zero, so every split is already balanced. For [0, 0, 0] the answer is two, which is the number of split points. No change can beat that.',
  'edge-first-index': 'Index 0 lies before every split point, so replacing it only shifts splits after it. With [4, 4] and k = 1, the only split lies after index 0, so the first index affects that one split. The answer is one.',
  'edge-last-index': 'Index n minus 1 lies after every split point, so replacing it can only shift the imbalance of splits before it. The scene uses [5, 1, 4] with k = 9, and the answer is one, which matches keeping the original.',
}

// Scene id -> the edge input its text is about (used by the scene and the test).
export const edgeInputs = {
  'edge-keep-original': edgeExamples.keepOriginal,
  'edge-one-split': edgeExamples.oneSplit,
  'edge-no-balance': edgeExamples.noBalance,
  'edge-same-value': edgeExamples.sameValue,
  'edge-negative-k': edgeExamples.negativeK,
  'edge-zero-run': edgeExamples.zeroRun,
  'edge-first-index': edgeExamples.oneSplit,
  'edge-last-index': edgeExamples.keepOriginal,
}

// Implementation scenes: one scene per trace phase. The "why" sentence is the reason for the phase.
const PHASE_WHY = {
  start: 'The method needs the total first, because a split is balanced when its left sum is half the total. Each of the split points is a candidate.',
  nochange: 'Before any change, count the splits that are already balanced. This count is the baseline that a single change must beat.',
  change: 'Each index is tried as the single replacement, and the splits it repairs are counted. The shift rule from the intuition scenes gives the target for each side.',
  done: 'The answer is the largest count among keeping the original and every single change. Returning it completes the method.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (PHASE_WHY[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id || frame.kind === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: PHASE_WHY[scene.id] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
