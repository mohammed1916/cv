import { quickselect, quickselectPython, quickselectRun, QUICKSELECT_PHASES } from '../families/quickselect/quickselect.js';

// Alternate method: quickselect for the median, then sum the distances to it.
export const alternate = {
  id: 'quickselect',
  method: 'Quickselect',
  time: 'O(n) expected',
  space: 'O(n)',
  summary: 'The median minimises the total distance. Select the middle element with quickselect instead of sorting, then add the absolute differences to it.',
  python: quickselectPython
    .replace('def quickselect(a, k):', 'def min_moves(nums):\n    a = list(nums)\n    k = len(a) // 2')
    .replace('    return a[k]', '    median = a[k]\n    return sum(abs(x - median) for x in nums)'),
};

export const phases = QUICKSELECT_PHASES;
export function trace(nums) {
  const mid = Math.floor(nums.length / 2);
  const selected = quickselectRun(nums, mid, undefined, {
    start: `Select the median, the element at rank ${mid}.`,
    done: sorted => sorted[mid],
  });
  const median = selected.result;
  const cost = nums.reduce((s, x) => s + Math.abs(x - median), 0);
  return {
    result: cost,
    frames: [...selected.frames.slice(0, -1), { phase: 'done', median, result: cost, message: `Median ${median}; total distance ${cost}.` }],
  };
}

export function solveAlternate(input) {
  return trace(input).result;
}
