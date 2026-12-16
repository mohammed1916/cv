// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Hash Table",
  "pattern": "Prefix sum with first index",
  "templateName": "maximum-size-subarray-sum-equals-k",
  "title": "Maximum Size Subarray Sum Equals k",
  "similarProblems": [
    {
      "number": 560,
      "title": "Subarray Sum Equals K",
      "relation": "similar_to",
      "pattern": "prefix sum with first index"
    },
    {
      "number": 523,
      "title": "Continuous Subarray Sum",
      "relation": "similar_to",
      "pattern": "prefix sum with first index"
    },
    {
      "number": 525,
      "title": "Contiguous Array",
      "relation": "similar_to",
      "pattern": "prefix sum with first index"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Count",
      "text": "Store counts instead of first indexes to count subarrays."
    },
    {
      "name": "Condition",
      "text": "Change the lookup key for modular or balanced conditions."
    }
  ],
  "patterns": [
    {
      "name": "Earlier prefix",
      "text": "A subarray sum is a difference of two prefix sums."
    },
    {
      "name": "Keep first occurrence",
      "text": "The earliest index gives the longest length."
    }
  ]
};
