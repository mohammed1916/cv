// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def find_nth_smallest_integer_with_k_one_bits(n, k):\n    from math import comb\n    idx = n - 1\n    value = 0\n    for i in range(k, 0, -1):\n        c = i - 1\n        while comb(c + 1, i) <= idx:\n            c += 1\n        value |= 1 << c\n        idx -= comb(c, i)\n    return value\n";

export const template = {
  category: "Math",
  pattern: "Math + Bit Manipulation",
  templateName: "find-nth-smallest-integer-with-k-one-bits",
  title: "Find Nth Smallest Integer With K One Bits",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Use binomial counts to place each set bit of the answer from the highest position down." }],
};
