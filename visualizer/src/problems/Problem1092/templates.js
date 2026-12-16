// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "DP on two strings",
  pattern: "LCS then merge",
  templateName: "problem1092-lcs-then-merge",
  title: "Shortest common supersequence",
  similarProblems: [
    { number: 1143, title: "Longest Common Subsequence", relation: 'similar_to', pattern: "the table to be walked" },
    { number: 583, title: "Delete Operation for Two Strings", relation: 'similar_to', pattern: "LCS-based answer" },
  ],
  code: python,
  commonChanges: [
    { name: "Output", text: "Walk the LCS table to build the actual string." },
    { name: "Length only", text: "The length is the sum minus the LCS." },
  ],
  patterns: [
    { name: "LCS table", text: "Build the 2-D table of common lengths." },
    { name: "Backtrack", text: "Walk from the end and emit letters." },
  ],
};
