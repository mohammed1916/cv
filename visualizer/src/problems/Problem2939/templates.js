// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = "def maximum_xor_product(a, b, n):\n    x = 0\n    gap = ((a >> n) << n) - ((b >> n) << n)\n    for i in range(n - 1, -1, -1):\n        bit = 1 << i\n        a_bit = 1 if a & bit else 0\n        b_bit = 1 if b & bit else 0\n        if a_bit == b_bit:\n            if a_bit == 0:\n                x |= bit\n        else:\n            want_a_one = gap <= 0\n            if (a_bit == 1) != want_a_one:\n                x |= bit\n            gap += bit if want_a_one else -bit\n    return ((a ^ x) * (b ^ x)) % 1000000007\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Bit Manipulation",
  templateName: "maximum-xor-product",
  title: "Maximum Xor Product",
  similarProblems: [
    { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: "similar_to", pattern: "build the best XOR bit by bit" },
    { number: 2429, title: "Minimize XOR", relation: "similar_to", pattern: "choose bits greedily to optimise an XOR" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Smaller bit width", text: "Change the range of bits n to widen or narrow the free positions." },
    { name: "Other product", text: "For a sum, the same greedy would not hold, so check the rule before reusing it." },
  ],
  patterns: [
    { name: "Core idea", text: "Set both values’ shared zero bits to one, then split the differing bits so the two values stay as close as possible." },
    { name: "Shared zero bits", text: "Set a bit in both values where both are zero." },
    { name: "Split differing bits", text: "Give the highest differing bit to one value and the rest to the other so they stay close." },
  ],
};
