// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: smallest value with or pattern. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 3133, title: "Minimum Array End", relation: "similar_to", pattern: "bit positions fixed by a target" },
  { number: 201, title: "Bitwise AND of Numbers Range", relation: "similar_to", pattern: "bit operations per position" },
];

const CODE = "def min_bitwise_array_ii(nums):\n    answers = []\n    for prime in nums:\n        bit = 0\n        while (prime >> bit) & 1:\n            bit += 1\n        if bit == 0:\n            answers.append(-1)\n        else:\n            answers.append(prime ^ (1 << (bit - 1)))\n    return answers\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "Smallest value with OR pattern",
  templateName: "bit-or-smallest",
  title: "Construct the Minimum Bitwise Array II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Target", text: "Each value's bitwise OR with the next gives the target." },
    { name: "Minimum", text: "The smallest valid value is chosen." },
    { name: "Bits", text: "Only the lowest zero bit can be cleared." },
  ],
  patterns: [
    { name: "Scan bits", text: "Check bits from low to high." },
    { name: "Clear one bit", text: "Remove the lowest set bit that can be cleared safely." },
  ],
};
