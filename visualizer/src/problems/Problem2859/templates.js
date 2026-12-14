// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def sum_by_set_bits(nums, k):\n    total = 0\n    for i in range(len(nums)):\n        if bin(i).count('1') == k:\n            total += nums[i]\n    return total\n";

export const template = {
  category: "Array",
  pattern: "Array + Bit Manipulation",
  templateName: "sum-of-values-at-indices-with-k-set-bits",
  title: "Sum of Values at Indices With K Set Bits",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Count the set bits of each index in binary and add the value at every index whose count equals k." }],
};
