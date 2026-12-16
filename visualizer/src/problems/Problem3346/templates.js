// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1004, title: "Max Consecutive Ones III", relation: "general_pattern", pattern: "a window that allows a limited number of changes" },
  { number: 453, title: "Minimum Moves to Equal Array Elements", relation: "general_pattern", pattern: "compare values with a shift" },
];

const CODE = "def max_frequency(nums, k, ops):\n    nums.sort()\n    best = 1\n    for v in set(nums):\n        lo = bisect_left(nums, v - k)\n        hi = bisect_right(nums, v + k)\n        best = max(best, min(hi - lo, ops + count_equal(nums, v)))\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Sort and sweep the range of values",
  templateName: "sorted-range-sweep",
  title: "Maximum Frequency of an Element After Performing Operations I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Range", text: "Each value can move within k." },
    { name: "Operations", text: "Only a limited number of changes is allowed." },
    { name: "Frequency", text: "The answer is the most matches." },
  ],
  patterns: [
    { name: "Sorted window", text: "Binary search finds the range." },
    { name: "Cap by operations", text: "Changes are limited by ops." },
    { name: "Candidate values", text: "Only existing values need checking." },
  ],
};
