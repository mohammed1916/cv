// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 376, title: "Wiggle Subsequence", relation: "similar_to", pattern: "alternating pattern in a subsequence" },
  { number: 978, title: "Longest Turbulent Subarray", relation: "similar_to", pattern: "alternating runs over a list" },
  { number: 3202, title: "Find the Maximum Length of Valid Subsequence II", relation: "similar_to", pattern: "same idea with a larger modulus" },
];

const CODE = "def maximum_length_valid_subsequence_i(nums):\n    evens = sum(1 for v in nums if v % 2 == 0)\n    odds = len(nums) - evens\n    runs = 1\n    for i in range(1, len(nums)):\n        if nums[i] % 2 != nums[i - 1] % 2:\n            runs += 1\n    return max(evens, odds, runs)\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Alternating parity subsequence",
  templateName: "alternating-parity-subsequence",
  title: "Find the Maximum Length of Valid Subsequence I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Modulus", text: "Generalise the parity rule to a sum modulo k; that is the next folder in the family." },
    { name: "Alternate rule", text: "Only the alternating case needs the run count; the same-parity cases need just a count." },
    { name: "Return the sequence", text: "Keep the indices, not only the length, if the sequence is needed." },
  ],
  patterns: [
    { name: "Three candidates", text: "The answer is the best of all evens, all odds, and the alternating subsequence." },
    { name: "Alternating count", text: "Count each time the parity changes from the previous item." },
  ],
};
