// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: index sum of character differences. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 567, title: "Permutation in String", relation: "similar_to", pattern: "character positions in two strings" },
  { number: 438, title: "Find All Anagrams in a String", relation: "similar_to", pattern: "character counts per window" },
];

const CODE = "def findPermutationDifference(s, t):\n    pos = {}\n    for i, ch in enumerate(s):\n";

export const template = {
  category: "String",
  pattern: "Index sum of character differences",
  templateName: "index-difference-sum",
  title: "Permutation Difference between Two Strings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Each letter", text: "Each letter appears once in each string." },
    { name: "Position difference", text: "The distance is the gap between its two positions." },
    { name: "Sum", text: "The answer sums the differences over all letters." },
  ],
  patterns: [
    { name: "Map positions", text: "Store the position of each letter in each string." },
    { name: "Sum the gaps", text: "Add the absolute differences." },
  ],
};
