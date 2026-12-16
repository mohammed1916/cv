// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "check values against a rule with a stored count" },
  { number: 448, title: "Find All Numbers Disappeared in an Array", relation: "general_pattern", pattern: "count values against their positions" },
];

const CODE = "def count_happy(nums):\n    nums.sort()\n    n = len(nums)\n    ways = 0\n    for k in range(n + 1):\n        if (k == 0 or nums[k - 1] < k) and (k == n or nums[k] > k):\n            ways += 1\n    return ways\n";

export const template = {
  category: "Sorting",
  pattern: "Count valid cut points after sorting",
  templateName: "sorted-cut-count",
  title: "Happy Students",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Sorted order", text: "Sorting puts the values in order." },
    { name: "Group size", text: "Choose k students to be selected." },
    { name: "Check", text: "Each k is tested against its neighbours." },
  ],
  patterns: [
    { name: "Sort first", text: "Sorting makes the check local." },
    { name: "Try each size", text: "The answer is a count over all sizes." },
    { name: "Boundary cases", text: "The first and last positions need no check on one side." },
  ],
};
