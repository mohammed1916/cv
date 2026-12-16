// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Segment Tree",
  "pattern": "2D Fenwick tree",
  "templateName": "range-sum-query-2d-mutable",
  "title": "Range Sum Query 2D - Mutable",
  "similarProblems": [
    {
      "number": 304,
      "title": "Range Sum Query 2D - Immutable",
      "relation": "similar_to",
      "pattern": "2d fenwick tree"
    },
    {
      "number": 307,
      "title": "Range Sum Query - Mutable",
      "relation": "similar_to",
      "pattern": "2d fenwick tree"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Row buckets",
      "text": "For few updates, keep one prefix array per row."
    },
    {
      "name": "Rectangle query",
      "text": "Combine four prefix queries by inclusion and exclusion."
    }
  ],
  "patterns": [
    {
      "name": "Nested tree",
      "text": "A tree of trees handles two axes with a product of logs."
    },
    {
      "name": "Delta update",
      "text": "Add the change to each covering node."
    }
  ]
};
