// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: longest common block.
import { python } from './algorithm'

const SIMILAR = [
  { number: 1143, title: "Longest Common Subsequence", relation: 'similar_to', pattern: "same longest common block idea" },
  { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "same longest common block idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Longest common block",
  templateName: "common-substring-table",
  title: "Maximum Length of Repeated Subarray",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Subsequence versus block", text: "Reset to zero on a mismatch for blocks, carry the best for subsequences." },
    { name: "Space", text: "Keep only the previous row to cut memory." },
  ],
  patterns: [
    { name: "Diagonal extension", text: "Match length equals one plus the diagonal neighbour." },
    { name: "Track the maximum", text: "Record the best cell while filling." },
  ],
};
