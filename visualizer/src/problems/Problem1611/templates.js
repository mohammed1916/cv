// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: gray code prefix xor. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 89, title: "Gray Code", relation: "variation_of", pattern: "Gray code and its inverse" },
  { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "bit scan over the binary form" },
  { number: 1404, title: "Number of Steps to Reduce a Number in Binary Form to One", relation: "similar_to", pattern: "bit-by-bit reading of the binary form" },
];

const CODE = "def minimum_one_bit_operations(n):\n    result = 0\n    value = n\n    while value > 0:\n        result ^= value\n        value >>= 1\n    return result\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "Gray code prefix XOR",
  templateName: "gray-code-prefix-xor",
  title: "Minimum One Bit Operations to Make Integers Zero",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Operation", text: "Each operation flips one bit under a rule that depends on the bit above." },
    { name: "Binary input", text: "The value is read from its binary bits, high to low." },
    { name: "Zero result", text: "The count is zero only when the input is zero." },
  ],
  patterns: [
    { name: "XOR of shifts", text: "The answer is the XOR of every right shift of n." },
    { name: "Shift until zero", text: "Stop once the shifted value reaches zero." },
    { name: "Constant space", text: "Only one accumulator and one shifting value are needed." },
  ],
};
