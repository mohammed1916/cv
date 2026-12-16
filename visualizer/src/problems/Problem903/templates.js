// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 484, title: "Find Permutation", relation: 'similar_to', pattern: "permutations built from I and D patterns" },
  { number: 60, title: "Permutation Sequence", relation: 'similar_to', pattern: "count permutations by structure" },
  { number: 1866, title: "Number of Ways to Rearrange Sticks With K Sticks Visible", relation: 'similar_to', pattern: "count orderings with a dp" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Rank of the last element",
  templateName: "valid-permutations-for-di-sequence",
  title: "Valid Permutations for DI Sequence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pattern", text: "Adjust the transition for I versus D." },
    { name: "Modulus", text: "Reduce each total modulo 10^9 + 7." },
  ],
  patterns: [
    { name: "Rank state", text: "dp[i][j] counts arrangements whose last element has rank j." },
    { name: "Prefix sums", text: "A D adds the ranks above and an I adds the ranks below, as prefix sums." },
  ],
};
