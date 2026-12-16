// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1837, title: "Sum of Digits in Base K", relation: "general_pattern", pattern: "sum the digits of a number" },
  { number: 2180, title: "Count Integers With Even Digit Sum", relation: "general_pattern", pattern: "digit sum rule over a range" },
];

const CODE = "def smallest_index(nums):\n    for i, v in enumerate(nums):\n        if digit_sum(v) == i:\n            return i\n    return -1\n";

export const template = {
  category: "Math",
  pattern: "Digit sum check by index",
  templateName: "digit-sum-index-check",
  title: "Smallest Index With Digit Sum Equal to Index",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Digit sum", text: "Add the digits of each value." },
    { name: "Index", text: "Compare the sum with the index." },
    { name: "First match", text: "The first valid index wins." },
  ],
  patterns: [
    { name: "Scan in order", text: "Stop at the first match." },
    { name: "Digit sum helper", text: "Break a number into digits." },
    { name: "Missing answer", text: "Return minus one if none match." },
  ],
};
