// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: bit count and subtraction. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 3226, title: "Number of Bit Changes to Make Two Integers Equal", relation: "similar_to", pattern: "compare bits of two numbers" },
  { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "count set bits" },
];

const CODE = "def min_operations_to_zero(num1, num2):\n    for k in range(65):\n        x = num1 - k * num2\n        if x >= k and bin(x).count('1') <= k:\n            return k\n    return -1\n";

export const template = {
  category: "Math",
  pattern: "Bit count and subtraction",
  templateName: "bit-count-subtraction",
  title: "Minimum Operations to Make the Integer Zero",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Operation", text: "Each operation subtracts a power of two." },
    { name: "Set bits", text: "The number of set bits must fit the operations." },
    { name: "Negative", text: "A negative target needs a different count." },
  ],
  patterns: [
    { name: "Try each count", text: "Test each number of operations." },
    { name: "Compare set bits", text: "The count of bits decides feasibility." },
  ],
};
