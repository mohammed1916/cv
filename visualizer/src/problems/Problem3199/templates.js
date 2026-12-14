// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_even_triples(a, b, c):\n    count = 0\n    for i in range(len(a)):\n        for j in range(len(b)):\n            for k in range(len(c)):\n                value = a[i] ^ b[j] ^ c[k]\n                if bin(value).count(\"1\") % 2 == 0:\n                    count += 1\n    return count\n";

export const template = {
  category: "Array",
  pattern: "Array + Bit Manipulation",
  templateName: "count-triplets-with-even-xor-set-bits-i",
  title: "Count Triplets with Even XOR Set Bits I",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Try every choice from the three arrays, XOR the picks, and count the triplets whose result has an even number of set bits." }],
};
