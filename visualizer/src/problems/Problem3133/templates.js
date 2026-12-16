// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: bit pattern to build a minimum. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 201, title: "Bitwise AND of Numbers Range", relation: "similar_to", pattern: "bit operations on a range" },
  { number: 2220, title: "Minimum Bit Flips to Convert Number", relation: "similar_to", pattern: "bit comparisons" },
];

const CODE = "def min_array_end(n, x):\n    value = x\n    remaining = n - 1\n    position = 0\n    while remaining > 0:\n        if not (x >> position) & 1:\n            value |= (remaining & 1) << position\n            remaining >>= 1\n        position += 1\n    return value\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "Bit pattern to build a minimum",
  templateName: "bit-pattern-minimum",
  title: "Minimum Array End",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Array end", text: "The last element must be the smallest value that keeps the bit pattern." },
    { name: "Bits", text: "Each set bit of x is kept in the result." },
    { name: "Length", text: "The sequence length sets how many values are added." },
  ],
  patterns: [
    { name: "Fill the free bits", text: "Place the extra count into free bit positions." },
    { name: "Keep the fixed bits", text: "Preserve the set bits of x." },
  ],
};
