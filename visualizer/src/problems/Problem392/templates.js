// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "TwoPointers",
  "pattern": "Subsequence match",
  "templateName": "problem392-is-subsequence",
  "title": "Is Subsequence",
  "similarProblems": [
    {
      "number": 792,
      "title": "Number of Matching Subsequences",
      "relation": "similar_to",
      "pattern": "many subsequence checks against one text"
    },
    {
      "number": 524,
      "title": "Longest Word in Dictionary through Deleting",
      "relation": "similar_to",
      "pattern": "subsequence test per word"
    },
    {
      "number": 1143,
      "title": "Longest Common Subsequence",
      "relation": "similar_to",
      "pattern": "common subsequence length"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Many queries",
      "text": "Pre-index positions per letter and binary search for the next one."
    },
    {
      "name": "Count matches",
      "text": "Return the matched length for the longest-prefix variant."
    }
  ],
  "patterns": [
    {
      "name": "Two pointers",
      "text": "One pointer per string, only moving forward."
    },
    {
      "name": "Greedy match",
      "text": "Matching the earliest possible letter never hurts."
    }
  ]
};
