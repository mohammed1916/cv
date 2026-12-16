// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "count set bits of a number" },
  { number: 1442, title: "Count Triplets That Can Form Two Arrays of Equal XOR", relation: "similar_to", pattern: "triplets combined with XOR" },
];

const CODE = "def count_even_triples(a, b, c):\n    count = 0\n    for i in range(len(a)):\n        for j in range(len(b)):\n            for k in range(len(c)):\n                value = a[i] ^ b[j] ^ c[k]\n                if bin(value).count(\"1\") % 2 == 0:\n                    count += 1\n    return count\n";

export const template = {
  category: "Array",
  pattern: "Array + Bit Manipulation",
  templateName: "count-triplets-with-even-xor-set-bits-i",
  title: "Count Triplets with Even XOR Set Bits I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Parity classes", text: "Count items by the parity of their bit counts, since parity of an XOR equals the sum of parities mod 2." },
    { name: "Larger arrays", text: "Use the parity class counts to reach linear time instead of a triple loop." },
    { name: "Odd rule", text: "Require an odd number of set bits by flipping the final parity test." },
  ],
  patterns: [
    { name: "Triple loop", text: "Each index from the three arrays is tried together." },
    { name: "Popcount test", text: "Count set bits of the XOR and test whether the count is even." },
  ],
};
