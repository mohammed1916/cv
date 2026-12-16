// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 242, title: "Valid Anagram", relation: "similar_to", pattern: "compare letter counts" },
  { number: 438, title: "Find All Anagrams in a String", relation: "general_pattern", pattern: "keep a window of letter counts" },
];

const CODE = "def min_anagram_length(s):\n    n = len(s)\n    for size in range(1, n + 1):\n        if n % size:\n            continue\n        if repeats_unit(s, size):      # every block has the same letter counts\n            return size\n    return n\n";

export const template = {
  category: "Hash Map",
  pattern: "Smallest repeated unit from letter counts",
  templateName: "smallest-unit-counts",
  title: "Minimum Length of Anagram Concatenation",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Block", text: "The string is a repeat of one block." },
    { name: "Counts", text: "Each block must have the same letter counts." },
    { name: "Smallest", text: "The shortest valid block is the answer." },
  ],
  patterns: [
    { name: "Try divisors", text: "Only block sizes that divide the length are tried." },
    { name: "Count compare", text: "Compare letter counts per block." },
    { name: "Shortest first", text: "Stop at the first valid size." },
  ],
};
