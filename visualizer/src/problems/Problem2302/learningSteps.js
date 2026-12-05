// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  equality: { nums: [3, 1], k: 8 },
  lowThreshold: { nums: [5, 6, 7], k: 5 },
  largeThreshold: { nums: [1, 2, 3, 4], k: 500 },
  single: { nums: [4], k: 5 },
  allOnes: { nums: [1, 1, 1, 1], k: 3 },
  shrinkRun: { nums: [9, 1, 1, 1], k: 12 },
}

// Every non-empty subarray whose score is strictly below k, as [start, end] index pairs.
export function validWindows({ nums, k }) {
  const windows = []
  for (let i = 0; i < nums.length; i++) {
    let sum = 0
    for (let j = i; j < nums.length; j++) {
      sum += nums[j]
      if (sum * (j - i + 1) < k) windows.push([i, j])
    }
  }
  return windows
}

// Implementation scenes map to one trace phase each.
const PHASE_OF = { 'grow-window': 'grow', 'shrink-window': 'shrink', 'count-windows': 'count', 'report-result': 'done' }

const WHY = {
  grow: 'The right end moves one step, so the window gains one value and its sum grows.',
  shrink: 'The score is still not below k, and only the left end can shrink the window. Dropping the leftmost value lowers both the sum and the length.',
  count: 'Every start from the left end to the right end gives a valid window that ends here. The number of those starts is added to the total.',
  done: 'Every right end has been processed, so the running total is the answer.',
}

const NO_SHRINK = 'This run never needs the shrink step. Every window the right end reaches already scores below k. The scene stays so the sequence is complete.'

const TEXT = {
  'input-output': 'The input is an object with nums, one to twelve integers from 1 to 20, and k, an integer from 1 to 500. The answer is the number of non-empty contiguous subarrays whose score is strictly below k. Overlapping windows are counted separately.',
  'expected-answer': 'For the current input, the answer is the number in the output box. It counts every window that passes the score test, including single values. Each window is counted once.',
  'score-rule': 'The score of a subarray is its sum multiplied by its length. A subarray counts only when that score is strictly less than k. A score equal to k is not enough.',
  'positive-growth': 'Every value is at least 1, so adding a value to a window raises its sum and its length. The score is sum times length, so it only grows when the window extends. A window that is too big stays too big as it grows.',
  'window-moves-right': 'For a fixed right end, the valid left ends form a block that stops at the right end. As the right end moves right, the left end never needs to move back. Each value enters the window once and leaves at most once.',
  'suffix-count': 'Once the left end is fixed for a right end, every start from the left end to the right end gives a valid window ending there. Those starts are counted in one step. Adding that count for each right end gives the answer.',
  'brute-force': 'Check every start and every end, and count the windows whose score is below k. This is correct because each subarray is examined. There are about n squared pairs, so the work grows with the square of the length.',
  'prefix-search': 'Prefix sums give any window sum with one subtraction. For each right end the score rises as the left end moves left, so a binary search finds the first valid left end. This takes about n log n steps.',
  'sliding-window': 'The left pointer moves right only when the window is too big, and each value enters and leaves at most once. The work is about one step per value, so the time is linear. The visualizer uses this approach.',
  'chosen-strategy': 'Use the sliding window with a running sum. Add the right value, shrink from the left while the score is not below k, then add the number of valid starts. Each value is added once and removed at most once.',
}

const EDGE = {
  'edge-equality': 'A score that equals k does not count, because the test is strict. In this example the single values 3 and 1 score 3 and 1, both below 8. The pair scores 4 × 2 = 8, which equals the limit, so it is excluded and the answer is 2.',
  'edge-low-threshold': 'When k is no larger than every value, no subarray can score below it. Here k is 5 and every value is at least 5, so every single value scores at least 5. None counts, and the answer is 0.',
  'edge-large-threshold': 'When k is larger than every possible score, every subarray counts. The largest score here is 10 × 4 = 40 for the whole array, which is below 500. All 10 subarrays count.',
  'edge-single-value': 'A single value has one subarray, and its score is the value itself. The value 4 is below k = 5, so it counts. The answer is 1.',
  'edge-all-ones': 'Ones are the smallest values, so windows grow slowly. With four ones and k = 3, a window of length 1 scores 1 and counts. A window of length 2 scores 4 and does not, so the answer is 4.',
  'edge-shrink-run': 'A large first value pushes the left end forward. With 9, 1, 1, 1 and k = 12, the window starting at 9 scores 20 and must drop 9 from the left. The answer for this input is 7.',
  'edge-empty-window': 'A value at or above k leaves no valid window ending at its position. In 5, 6, 7 with k = 5, the left end passes the right end at every step. Those positions add zero, so the answer is 0.',
  'edge-whole-array': 'The whole array can be the only valid window when its score is below k. With 1, 2, 3, 4 and k = 500, the whole array scores 40 and counts with every shorter window. The shrink step never runs for this input.',
}

// Beats for implementation scenes come from the trace frames of their phase; every other scene has text beats.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF[scene.id]
  if (phase) {
    if (!run) return []
    const beats = run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${WHY[phase]} ${step.message}`, step }))
    if (beats.length) return beats
    return [{ title: scene.title, narration: phase === 'shrink' ? NO_SHRINK : scene.title }]
  }
  if (scene.id === 'walkthrough') {
    if (!run) return []
    return run.frames.map(step => ({ title: step.phase, narration: `${WHY[step.phase]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}

