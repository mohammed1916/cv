// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Spend all k doublings on one element, trying each element with prefix and suffix OR tables.

const SIMILAR = [
  { number: 238, title: "Product of Array Except Self", relation: "general_pattern", pattern: "prefix and suffix tables" },
  { number: 371, title: "Sum of Two Integers", relation: "general_pattern", pattern: "bit-level combination" },
  { number: 1442, title: "Count Triplets That Can Form Two Arrays of Equal XOR", relation: "general_pattern", pattern: "prefix values in bit form" },
];

const CODE = `def max_or(nums, k):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] | x
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = suffix[i + 1] | nums[i]
    best = 0
    for i, x in enumerate(nums):
        best = max(best, prefix[i] | (x << k) | suffix[i + 1])
    return best
`;

export const template = {
  category: "Bit Manipulation",
  pattern: "Prefix and suffix OR tables",
  templateName: "prefix-suffix-or-best",
  title: "Maximum OR",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Operation count", text: "Change the shift when the operation is not a doubling." },
    { name: "Target", text: "Maximise a different bit rule when needed." },
    { name: "Ties", text: "Keep the first best element when the answer does not depend on ties." },
  ],
  patterns: [
    { name: "Prefix and suffix", text: "Each element is combined with everything before and after it." },
    { name: "Shift one element", text: "All operations go to one element, which is the only choice that changes the total." },
    { name: "Try each", text: "Each element is tried once in linear time." },
  ],
};
