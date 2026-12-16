// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "DP",
  "pattern": "Run extension",
  "templateName": "problem413-arithmetic-slices",
  "title": "Arithmetic Slices",
  "similarProblems": [
    {
      "number": 446,
      "title": "Arithmetic Slices II - Subsequence",
      "relation": "variation_of",
      "pattern": "same idea for subsequences"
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
      "name": "Subarray versus subsequence",
      "text": "Subsequences need a map of difference counts per index."
    },
    {
      "name": "Minimum length",
      "text": "Change three to another minimum length in the counter rule."
    }
  ],
  "patterns": [
    {
      "name": "Run counter",
      "text": "A run of length L adds L-2 new slices."
    },
    {
      "name": "Local rule",
      "text": "Only the last three values matter."
    }
  ]
};
