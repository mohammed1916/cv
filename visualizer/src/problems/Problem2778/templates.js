// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1365, title: "How Many Numbers Are Smaller Than the Current Number", relation: "general_pattern", pattern: "count values by index rule" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a check of each index against the input" },
];

const CODE = "def sum_special_squares(nums):\n    n = len(nums)\n    total = 0\n    for i, v in enumerate(nums, start=1):\n        if n % i == 0:          # index divides the length\n            total += v * v\n    return total\n";

export const template = {
  category: "Array",
  pattern: "Sum over special indices",
  templateName: "special-index-sum",
  title: "Sum of Squares of Special Elements",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Divisibility", text: "An index is special when it divides the length." },
    { name: "Squares", text: "Each special value is squared before adding." },
    { name: "Index base", text: "Indices here start at one." },
  ],
  patterns: [
    { name: "Filter then sum", text: "Pick the matching items, then combine." },
    { name: "Divisor check", text: "Use a remainder test on the index." },
    { name: "One pass", text: "Each item is checked once." },
  ],
};
