// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1752, title: "Check if Array Is Sorted and Rotated", relation: "general_pattern", pattern: "compare each pair of neighbours" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "check a stored condition for each item" },
];

const CODE = "def is_special(nums):\n    for a, b in zip(nums, nums[1:]):\n        if (a - b) % 2 == 0:       # same parity next to each other\n            return False\n    return True\n";

export const template = {
  category: "Array",
  pattern: "Check neighbouring parity",
  templateName: "neighbour-parity-check",
  title: "Special Array I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pair", text: "Each neighbouring pair is checked." },
    { name: "Parity", text: "Neighbours must have different parity." },
    { name: "Answer", text: "Any failing pair makes the array not special." },
  ],
  patterns: [
    { name: "Pairwise check", text: "Compare adjacent items." },
    { name: "Early exit", text: "Stop at the first failure." },
    { name: "Modulo test", text: "A remainder test checks parity." },
  ],
};
