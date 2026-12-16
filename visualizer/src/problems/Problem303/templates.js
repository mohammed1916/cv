// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Prefix Sum",
  "pattern": "Prefix sums",
  "templateName": "range-sum-query-immutable",
  "title": "Range Sum Query - Immutable",
  "similarProblems": [
    {
      "number": 304,
      "title": "Range Sum Query 2D - Immutable",
      "relation": "similar_to",
      "pattern": "prefix sums"
    },
    {
      "number": 307,
      "title": "Range Sum Query - Mutable",
      "relation": "similar_to",
      "pattern": "prefix sums"
    },
    {
      "number": 560,
      "title": "Subarray Sum Equals K",
      "relation": "similar_to",
      "pattern": "prefix sums"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Updates",
      "text": "When values change, use a Fenwick tree or segment tree."
    },
    {
      "name": "Other operations",
      "text": "Prefix products or xor prefixes work the same way."
    }
  ],
  "patterns": [
    {
      "name": "Prefix difference",
      "text": "The range sum is the difference of two prefix values."
    },
    {
      "name": "Pad with zero",
      "text": "A leading zero removes a special case for the first index."
    }
  ]
};
