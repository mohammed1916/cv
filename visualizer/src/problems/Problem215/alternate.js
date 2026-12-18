import { quickselect, quickselectPython, quickselectRun, QUICKSELECT_PHASES } from '../families/quickselect/quickselect.js';

// Alternate method: quickselect. The k-th largest is the element of ascending rank len-k.
export const alternate = {
  id: 'quickselect',
  method: 'Quickselect',
  time: 'O(n) expected',
  space: 'O(n)',
  summary: 'Partition around a pivot and keep only the side that contains the target rank. On average the work halves each round, so the whole search is linear in expectation.',
  python: quickselectPython.replace('def quickselect(a, k):', 'def kth_largest(nums, k):\n    a = list(nums)\n    k = len(a) - k') + '\n',
};

export const phases = QUICKSELECT_PHASES;
export function trace({ nums, k }) {
  const index = nums.length - k;
  return quickselectRun(nums, index, undefined, {
    start: `Find ascending rank ${index}: the ${k}-th largest.`,
    done: sorted => sorted[index],
  });
}

export function solveAlternate(input) {
  return trace(input).result;
}
