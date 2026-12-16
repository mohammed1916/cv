// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "DP",
  "pattern": "Difference map per index",
  "templateName": "problem446-arithmetic-slices-ii-subsequence",
  "title": "Arithmetic Slices II",
  "similarProblems": [
    {
      "number": 413,
      "title": "Arithmetic Slices",
      "relation": "variation_of",
      "pattern": "same idea for contiguous slices"
    },
    {
      "number": 1027,
      "title": "Longest Arithmetic Subsequence",
      "relation": "similar_to",
      "pattern": "difference-based DP"
    },
    {
      "number": 1218,
      "title": "Longest Arithmetic Subsequence of Given Difference",
      "relation": "similar_to",
      "pattern": "difference-based DP"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Weak slices",
      "text": "Count length-two sequences too and subtract them at the end."
    },
    {
      "name": "Longest only",
      "text": "Store the length, not the count, for the longest variant."
    }
  ],
  "patterns": [
    {
      "name": "Map per index",
      "text": "dp[i][d] counts subsequences ending at i with difference d."
    },
    {
      "name": "Pair loop",
      "text": "Every pair j < i supplies a difference."
    }
  ]
};
