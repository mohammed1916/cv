// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1143, title: "Longest Common Subsequence", relation: "similar_to", pattern: "same table, maximise a length" },
  { number: 72, title: "Edit Distance", relation: "similar_to", pattern: "same table, minimise operations" },
  { number: 392, title: "Is Subsequence", relation: "similar_to", pattern: "the yes or no version of the same match" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Two-string count table",
  templateName: "subsequence-count-dp",
  title: "Distinct Subsequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count versus length", text: "Add counts instead of taking a maximum." },
    { name: "Rolling row", text: "Keep one row and fill it from the right to save space." },
  ],
  patterns: [
    { name: "Skip or use", text: "Either skip the letter in s or use it to match one in t." },
    { name: "Empty target", text: "Matching an empty string has exactly one way." },
  ],
};
