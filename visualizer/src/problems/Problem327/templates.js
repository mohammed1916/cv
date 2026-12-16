// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Merge Sort",
  "pattern": "Merge sort on prefix sums",
  "templateName": "count-of-range-sum",
  "title": "Count of Range Sum",
  "similarProblems": [
    {
      "number": 315,
      "title": "Count of Smaller Numbers After Self",
      "relation": "similar_to",
      "pattern": "merge sort on prefix sums"
    },
    {
      "number": 493,
      "title": "Reverse Pairs",
      "relation": "similar_to",
      "pattern": "merge sort on prefix sums"
    },
    {
      "number": 1649,
      "title": "Create Sorted Array through Instructions",
      "relation": "similar_to",
      "pattern": "merge sort on prefix sums"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Counting tool",
      "text": "A Fenwick tree over compressed prefix sums gives the same answer."
    },
    {
      "name": "Bounds",
      "text": "Change the window of allowed differences."
    }
  ],
  "patterns": [
    {
      "name": "Prefix pairs",
      "text": "A range sum is the difference of two prefix sums."
    },
    {
      "name": "Two moving pointers",
      "text": "In sorted halves, valid boundaries move monotonically."
    }
  ]
};
