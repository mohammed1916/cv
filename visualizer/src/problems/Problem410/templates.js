// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "BinarySearch",
  "pattern": "Search on the largest sum",
  "templateName": "problem410-split-array-largest-sum",
  "title": "Split Array Largest Sum",
  "similarProblems": [
    {
      "number": 1011,
      "title": "Capacity To Ship Packages Within D Days",
      "relation": "similar_to",
      "pattern": "binary search on a capacity"
    },
    {
      "number": 875,
      "title": "Koko Eating Bananas",
      "relation": "similar_to",
      "pattern": "binary search on a rate"
    },
    {
      "number": 1482,
      "title": "Minimum Number of Days to Make m Bouquets",
      "relation": "similar_to",
      "pattern": "binary search on a feasibility threshold"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "DP version",
      "text": "A table by parts and prefix gives the same answer but slower."
    },
    {
      "name": "Min or max",
      "text": "Flip the goal when maximising the smallest part."
    }
  ],
  "patterns": [
    {
      "name": "Feasibility check",
      "text": "A greedy packing decides whether a limit works."
    },
    {
      "name": "Monotone answer",
      "text": "If a limit works, every larger limit works."
    }
  ]
};
