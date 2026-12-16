// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "walk the set bits of a number" },
  { number: 338, title: "Counting Bits", relation: "similar_to", pattern: "count bits for a range of numbers" },
];

const CODE = "def even_odd_bits(n):\n    even = odd = 0\n    index = 0\n    while n:\n        if n & 1:\n            if index % 2 == 0:\n                even += 1\n            else:\n                odd += 1\n        n >>= 1\n        index += 1\n    return [even, odd]\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "Count bits by parity of position",
  templateName: "bit-parity-count",
  title: "Number of Even and Odd Bits",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Position", text: "Even and odd indices are counted separately." },
    { name: "Set bits", text: "Only set bits add to a count." },
    { name: "Result", text: "The answer is a pair of counts." },
  ],
  patterns: [
    { name: "Bit walk", text: "Read the bits from the lowest up." },
    { name: "Index parity", text: "The index decides which count grows." },
    { name: "Two counters", text: "Keep one counter for each parity." },
  ],
};
