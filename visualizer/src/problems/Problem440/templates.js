// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Prefix subtree counts",
  "templateName": "problem440-k-th-smallest-in-lexicographical-order",
  "title": "K-th Smallest in Lexicographical Order",
  "similarProblems": [
    {
      "number": 386,
      "title": "Lexicographical Numbers",
      "relation": "similar_to",
      "pattern": "same implicit digit tree"
    },
    {
      "number": 400,
      "title": "Nth Digit",
      "relation": "similar_to",
      "pattern": "count by digit level"
    },
    {
      "number": 668,
      "title": "Kth Smallest Number in Multiplication Table",
      "relation": "similar_to",
      "pattern": "count and search by value"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Subtree count",
      "text": "The count at each level is the overlap with n."
    },
    {
      "name": "Move or descend",
      "text": "Use the count to decide each step."
    }
  ],
  "patterns": [
    {
      "name": "Skip whole subtrees",
      "text": "Never list numbers; only count them."
    },
    {
      "name": "Logarithmic steps",
      "text": "The walk depth is the number of digits."
    }
  ]
};
