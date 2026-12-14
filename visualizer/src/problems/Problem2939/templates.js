// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def maximum_xor_product(a, b, n):\n    x = 0\n    gap = ((a >> n) << n) - ((b >> n) << n)\n    for i in range(n - 1, -1, -1):\n        bit = 1 << i\n        a_bit = 1 if a & bit else 0\n        b_bit = 1 if b & bit else 0\n        if a_bit == b_bit:\n            if a_bit == 0:\n                x |= bit\n        else:\n            want_a_one = gap <= 0\n            if (a_bit == 1) != want_a_one:\n                x |= bit\n            gap += bit if want_a_one else -bit\n    return ((a ^ x) * (b ^ x)) % 1000000007\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Bit Manipulation",
  templateName: "maximum-xor-product",
  title: "Maximum Xor Product",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Set both values\u2019 shared zero bits to one, then split the differing bits so the two values stay as close as possible." }],
};
