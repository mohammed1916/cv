import { buildTrace } from './algorithm.js'

// Original worked example, chosen for this guide: sorted it is [1, 3, 4, 6] with target 7.
export const WORKED = { nums: [4, 1, 6, 3], target: 7 }

// Fixed inputs for the requirement scenes. Each narration states the answer it depends on.
export const EDGE_CASES = {
  'edge-single-fits': {
    nums: [5], target: 10, answer: 1,
    text: 'A single value is both the smallest and the largest of its own subsequence, so its sum is twice the value. Here 5 + 5 = 10 is exactly the target, so the one-element subsequence counts. The answer is 1.',
  },
  'edge-single-too-large': {
    nums: [5], target: 9, answer: 0,
    text: 'A lone value still counts as both ends, so the sum is twice the value. Here 5 + 5 = 10 is above 9, so no subsequence qualifies. The answer is 0.',
  },
  'edge-exact-target': {
    nums: [2, 3], target: 5, answer: 2,
    text: 'The condition is at most the target, so a sum equal to the target is allowed. Sorted, the ends of [2, 3] add to exactly 5, so the whole pair counts. The subsequence [3] alone gives 6, which is too large, and [2] alone gives 4, which fits. The answer is 2.',
  },
  'edge-no-pair-fits': {
    nums: [50, 60], target: 10, answer: 0,
    text: 'Every possible pair is far above the target, so the right pointer keeps moving left until it passes the left pointer. Even the smallest value alone would need 100 to fit, and 100 is well above 10. The answer is 0.',
  },
  'edge-repeated-values': {
    nums: [3, 3, 3, 3], target: 6, answer: 15,
    text: 'Equal values in different positions are separate choices, so each position can be taken or skipped on its own. Every pair of ends sums to 6, which is within the target, so all four positions are free. That gives 2^4 - 1 = 15 nonempty subsets. The answer is 15.',
  },
  'edge-one-pair-cut': {
    nums: [1, 100], target: 101, answer: 2,
    text: 'Among several values, the rule can remove some subsets and keep others. Here 1 + 100 = 101 fits exactly, but the subsequence [100] alone sums to 200, which is over the target, so it is cut. The subsequences [1] and [1, 100] survive. The answer is 2.',
  },
  'edge-all-subsets': {
    nums: [1, 2, 3], target: 100, answer: 7,
    text: 'When the target is large enough, nothing is cut. Every subset of [1, 2, 3] has a smallest and largest value whose sum is at most 100. That gives 2^3 - 1 = 7 nonempty subsets. The answer is 7.',
  },
  'edge-extreme-limits': {
    nums: [100, 100], target: 200, answer: 3,
    text: 'The largest allowed values meet the largest allowed target at the boundary. Here 100 + 100 = 200 is exactly the target, so the pair counts along with each single 100. The subsequences are [100], [100] and [100, 100]. The answer is 3.',
  },
  'edge-largest-input': {
    nums: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], target: 2, answer: 4095,
    text: 'The largest allowed input has 12 values. Every value is 1 and the target is 2, so every nonempty subset qualifies. The powers of two from 2^0 up to 2^11 add to 2^12 - 1 = 4095. The answer is 4095.',
  },
}

const TEXT = {
  'input-output': 'The input is an object with nums, a list of integers, and target, a single integer. The output is how many nonempty subsequences have a smallest and largest value whose sum is at most target, reported modulo 1,000,000,007.',
  'expected-result': 'For the worked example, nums [4, 1, 6, 3] with target 7, the answer is 10. Two subsequences with equal values at different positions count as different subsequences.',
  'intuition-sort': 'The reason comes first: a smallest and a largest value are easy to find when the values are in order. Sorting the worked example gives [1, 3, 4, 6], so the left end is always the smallest value in any window. The pointers therefore start at the two ends, 1 and 6.',
  'intuition-shrink': 'The reason comes first: as the left pointer moves right, its value never gets smaller, so a pair that already overshoots keeps overshooting. Here 3 + 6 = 9 is above 7, and every later left value is at least 3. The right end can be dropped for good, so the right pointer moves to 4.',
  'intuition-fixed-min': 'The reason comes first: once a minimum is fixed, the values after it can join freely as long as the largest chosen value still fits. With 1 fixed and 1 + 6 = 7 fitting, the values 3, 4 and 6 can each be in or out. Every combination keeps 1 as the minimum and stays within the target.',
  'intuition-powers': 'The reason comes first: listing subsets one by one would be slow, but each free position doubles the number of choices. For the minimum 1 with the right pointer at index 3, three positions are free. That gives 2^3 = 8 subsets, and the code adds this power of two in a single step.',
  'alt-brute-force': 'Brute force tries every nonempty subset, finds its smallest and largest value, and checks the sum. With n values there are 2^n - 1 subsets, so the cost is about O(2^n × n) time, which is only practical for a handful of values. On the worked example it checks 15 subsets to find the 10 that qualify.',
  'alt-all-pairs': 'Fix every pair of indexes i ≤ j as the smallest and largest positions, and skip the pair when its sum is too large. Each valid pair adds 2^(j - i - 1) subsets, or one subset when i = j, using a table of powers of two. The cost is O(n^2) time and O(n) space, simple to explain but it visits about n^2 / 2 pairs.',
  'alt-binary-search': 'Sort the values, then for each smallest value binary search for the largest value that still fits beside it. Add the powers of two for that range, which gives the same counts as the pointers. The cost is O(n log n) time, but it repeats a search that the two pointers never need, because the boundary only moves left.',
  'select-two-pointers': 'Two pointers are chosen because the boundary only moves in one direction: as the left value grows, the largest value that still fits can only move left. One walk over the sorted list therefore finds every boundary in O(n) after the sort, for O(n log n) time and O(n) space.',
}

const PHASE_OF = {
  'impl-start': 'start',
  'impl-shrink': 'shrink',
  'impl-count': 'count',
  'impl-done': 'done',
}

const NO_FRAME = {
  start: 'Every run begins by sorting, so this step always appears. The pointers are then set at the two ends of the sorted list.',
  shrink: 'For this input no pair overshoots the target at the moment it is checked, so the right pointer never has to move past a value. This step is skipped.',
  count: 'For this input no pair fits the target, so no window is counted. This step does not appear in the trace.',
  done: 'The trace always ends with this report. The total is returned after the pointers cross.',
}

function text(scene, narration) {
  return [{ title: scene.title, narration }];
}

// One narration per trace frame, built from the frame's own snapshot so the words match the picture.
function frameNarration(frame, run) {
  const { sorted, left, right, sum, add, total } = frame.snapshot;
  const target = run.input.target;
  const vl = sorted[left], vr = sorted[right];
  if (frame.phase === 'start') {
    return `Sorting puts the smallest value at the left end and the largest at the right end. The pointers start at l = ${left} (value ${vl}) and r = ${right} (value ${vr}) for target ${target}.`;
  }
  if (frame.phase === 'shrink') {
    return `${vl} + ${vr} = ${sum} is above ${target}. Every later left value is at least ${vl}, so this right value can never fit beside any of them. Move r from index ${right} to index ${right - 1}.`;
  }
  if (frame.phase === 'count') {
    return `${vl} + ${vr} = ${sum} is at most ${target}. The ${right - left} positions after index ${left} up to index ${right} are free, which gives 2^${right - left} = ${add} subsets that start with ${vl} and use nothing past index ${right}. Add ${add} to the total, which is now ${total}, and move l right.`;
  }
  return `The pointers have crossed, so every left value has been considered. The total is ${run.result}, taken modulo 1,000,000,007.`;
}

function implementationBeats(scene, run, phase) {
  const frames = run.frames.filter(frame => frame.phase === phase);
  if (!frames.length) return [{ title: scene.title, narration: NO_FRAME[phase], step: null }];
  return frames.map(frame => ({ title: scene.title, narration: frameNarration(frame, run), step: frame }));
}

// Pure function: the scene id decides the content; `run` supplies the trace for implementation scenes only.
export function getLearningSteps({ scene, run }) {
  const id = scene.id;
  if (EDGE_CASES[id]) return text(scene, EDGE_CASES[id].text);
  if (PHASE_OF[id]) return implementationBeats(scene, run ?? buildTrace(WORKED), PHASE_OF[id]);
  if (TEXT[id]) return text(scene, TEXT[id]);
  return [];
}

export function sortedOf(nums) {
  return [...nums].sort((a, b) => a - b);
}
