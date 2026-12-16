// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Design",
  "pattern": "Ordered intervals with merge",
  "templateName": "data-stream-as-disjoint-intervals",
  "title": "Data Stream as Disjoint Intervals",
  "similarProblems": [
    {
      "number": 228,
      "title": "Summary Ranges",
      "relation": "similar_to",
      "pattern": "ordered intervals with merge"
    },
    {
      "number": 56,
      "title": "Merge Intervals",
      "relation": "similar_to",
      "pattern": "ordered intervals with merge"
    },
    {
      "number": 57,
      "title": "Insert Interval",
      "relation": "similar_to",
      "pattern": "ordered intervals with merge"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Structure",
      "text": "Use an ordered map or a union find on values."
    },
    {
      "name": "Query",
      "text": "Add a query for the total covered length."
    }
  ],
  "patterns": [
    {
      "name": "Neighbour merge",
      "text": "A new value may join its left and right intervals."
    },
    {
      "name": "Ordered storage",
      "text": "Sorted starts allow a binary search."
    }
  ]
};
