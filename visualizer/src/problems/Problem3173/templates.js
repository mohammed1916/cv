// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 136, title: "Single Number", relation: "general_pattern", pattern: "combine values with a bit operation" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "pair each value with its neighbour" },
];

const CODE = "def or_adjacent(nums):\n    return [nums[i] | nums[i + 1] for i in range(len(nums) - 1)]\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "Adjacent OR of an array",
  templateName: "adjacent-or-pairs",
  title: "Bitwise OR of Adjacent Elements",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Neighbour", text: "Each output pairs a value with the next one." },
    { name: "Bit OR", text: "OR sets a bit if either value has it." },
    { name: "Length", text: "The output has one less value." },
  ],
  patterns: [
    { name: "Sliding pair", text: "Look at two items at a time." },
    { name: "Bitwise combine", text: "OR merges bits." },
    { name: "Single pass", text: "Each pair is one step." },
  ],
};
