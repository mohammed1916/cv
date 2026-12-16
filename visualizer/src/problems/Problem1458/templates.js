// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Two sequence alignment DP.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1143, title: "Longest Common Subsequence", relation: 'similar_to', pattern: "a table over two sequences" },
  { number: 1035, title: "Uncrossed Lines", relation: 'similar_to', pattern: "aligning two sequences in order" },
  { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "starting fresh or extending a sum" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Two sequence alignment DP",
  templateName: "two-sequence-dp",
  title: "Max Dot Product of Two Subsequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Edit cost", text: "Replace the dot product with another pair score." },
    { name: "Space saving", text: "Keep only two rows of the table." },
  ],
  patterns: [
    { name: "Pair, skip A, skip B", text: "Each cell chooses among three moves." },
    { name: "Nonempty guard", text: "Allow starting a fresh pair so the pick is never empty." },
  ],
};
