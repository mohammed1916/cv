// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "HashTable",
  "pattern": "Pair sums meet in the middle",
  "templateName": "problem454-4sum-ii",
  "title": "4Sum II",
  "similarProblems": [
    {
      "number": 1,
      "title": "Two Sum",
      "relation": "similar_to",
      "pattern": "hash lookup of the complement"
    },
    {
      "number": 18,
      "title": "4Sum",
      "relation": "variation_of",
      "pattern": "find 4 values summing to a target"
    },
    {
      "number": 15,
      "title": "3Sum",
      "relation": "similar_to",
      "pattern": "sum to zero"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Target",
      "text": "Replace zero with a target and look up target minus sum."
    },
    {
      "name": "Memory",
      "text": "Keep only one pair-sum map to save space."
    }
  ],
  "patterns": [
    {
      "name": "Split in two halves",
      "text": "Two pairs turn n^4 into n^2."
    },
    {
      "name": "Counts not lists",
      "text": "Store counts of sums to count tuples directly."
    }
  ]
};
