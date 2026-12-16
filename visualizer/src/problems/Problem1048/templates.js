// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "DP over words",
  pattern: "Delete one letter",
  templateName: "problem1048-delete-one-letter",
  title: "Longest string chain",
  similarProblems: [
    { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "extend the best shorter chain" },
    { number: 354, title: "Russian Doll Envelopes", relation: 'similar_to', pattern: "sort first, then chain" },
  ],
  code: python,
  commonChanges: [
    { name: "Predecessor rule", text: "Change the allowed edit from deletion to replacement or insertion." },
    { name: "Sort key", text: "Sort by length so every predecessor is processed before its successor." },
  ],
  patterns: [
    { name: "Hash by word", text: "Store the best chain length per word in a map." },
    { name: "Generate predecessors", text: "Delete each letter once to enumerate every possible predecessor." },
  ],
};
