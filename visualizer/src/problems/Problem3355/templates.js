// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1109, title: "Corporate Flight Bookings", relation: "similar_to", pattern: "add over ranges with a difference array" },
  { number: 370, title: "Range Addition", relation: "general_pattern", pattern: "add a value to a range in one pass" },
];

const CODE = "def is_zero_array(nums, queries):\n    diff = [0] * (len(nums) + 1)\n    for l, r in queries:\n        diff[l] += 1\n        diff[r + 1] -= 1\n    run = 0\n    for i, v in enumerate(nums):\n        run += diff[i]\n        if v > run:\n            return False\n    return True\n";

export const template = {
  category: "Prefix Sum",
  pattern: "Difference array for range decrements",
  templateName: "difference-array-range",
  title: "Zero Array Transformation I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Range", text: "Each query covers a range of indices." },
    { name: "Running cover", text: "The running sum counts how many queries cover an index." },
    { name: "Check", text: "Each value must be covered enough." },
  ],
  patterns: [
    { name: "Difference array", text: "Mark the start and end of a range." },
    { name: "Prefix sum", text: "Running sum rebuilds coverage." },
    { name: "Linear time", text: "One pass answers all checks." },
  ],
};
