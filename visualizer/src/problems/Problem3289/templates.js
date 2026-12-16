// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 260, title: "Single Number III", relation: "similar_to", pattern: "xor all values then split by a bit" },
  { number: 136, title: "Single Number", relation: "general_pattern", pattern: "xor cancels pairs" },
];

const CODE = "def sneaky_numbers(nums):\n    x = 0\n    for v in nums:\n        x ^= v\n    low = x & -x                   # a bit where the two answers differ\n    a = b = 0\n    for v in nums:\n        if v & low:\n            a ^= v\n        else:\n            b ^= v\n    return sorted([a, b])\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "XOR splits two missing values",
  templateName: "xor-split-pair",
  title: "The Two Sneaky Numbers of Digitville",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pair", text: "Two numbers appear twice and the rest once." },
    { name: "Split bit", text: "A differing bit splits the two answers." },
    { name: "Output", text: "Return the two numbers in order." },
  ],
  patterns: [
    { name: "XOR cancel", text: "Equal pairs cancel to zero." },
    { name: "Lowest set bit", text: "Isolate one bit with a mask." },
    { name: "Two buckets", text: "Split values by a bit." },
  ],
};
