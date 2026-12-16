// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "BinarySearch",
  "pattern": "Value-range search",
  "templateName": "problem378-kth-smallest-element-in-a-sorted-matrix",
  "title": "Kth Smallest Element in a Sorted Matrix",
  "similarProblems": [
    {
      "number": 373,
      "title": "Find K Pairs with Smallest Sums",
      "relation": "similar_to",
      "pattern": "frontier heap over sorted rows"
    },
    {
      "number": 74,
      "title": "Search a 2D Matrix",
      "relation": "similar_to",
      "pattern": "use the sorted layout to prune"
    },
    {
      "number": 719,
      "title": "Find K-th Smallest Pair Distance",
      "relation": "similar_to",
      "pattern": "binary search on value plus counting"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Heap or value search",
      "text": "A heap costs k log n; the value search costs n log range."
    },
    {
      "name": "Counting walk",
      "text": "Walk from a corner to count entries at most a value in linear time."
    }
  ],
  "patterns": [
    {
      "name": "Search the answer",
      "text": "Binary search over values, not indices."
    },
    {
      "name": "Staircase count",
      "text": "Rows and columns sorted lets one pointer path count everything."
    }
  ]
};
