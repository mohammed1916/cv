// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "count set bits in a binary form" },
  { number: 461, title: "Hamming Distance", relation: "general_pattern", pattern: "compare bits with xor" },
];

const CODE = "def min_ops(n):\n    steps = 0\n    while n:\n        if n & 1:\n            if n & 3 == 3 and n != 3:  # a run of ones: add 1 to clear it\n                n += 1\n            else:\n                n -= 1\n        else:\n            n >>= 1\n        steps += 1\n    return steps\n";

export const template = {
  category: "Greedy",
  pattern: "Bit steps to reach zero",
  templateName: "bit-greedy-steps",
  title: "Minimum Operations to Reduce an Integer to 0",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Operation", text: "Add or subtract a power of two to reach zero." },
    { name: "Runs of ones", text: "A long run of ones is cheaper to add away." },
    { name: "Shift", text: "Even numbers just shift." },
  ],
  patterns: [
    { name: "Bit view", text: "Look at the lowest bits." },
    { name: "Carry", text: "Adding one clears a run of ones." },
    { name: "Small case", text: "Handle the value three separately." },
  ],
};
