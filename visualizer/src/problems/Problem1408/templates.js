// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Check substrings pairwise.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: "Find the Index of First Occurrence in a String", relation: "similar_to", pattern: "substring search" },
  { number: 14, title: "Longest Common Prefix", relation: "similar_to", pattern: "compare words" },
  { number: 392, title: "Is Subsequence", relation: "similar_to", pattern: "compare two strings" },
];

export const template = {
  category: "String Matching",
  pattern: "Check substrings pairwise",
  templateName: "check-substrings-pairwise",
  title: "String Matching in an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Relation", text: "Use prefix or subsequence in place of substring." },
    { name: "Scale", text: "Use a suffix structure for large input." },
  ],
  patterns: [
    { name: "Pairs", text: "Check each pair once." },
    { name: "Skip self", text: "A word never matches itself." },
  ],
};
