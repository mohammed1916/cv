// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Segment Tree",
  "pattern": "Binary indexed or segment tree",
  "templateName": "range-sum-query-mutable",
  "title": "Range Sum Query - Mutable",
  "similarProblems": [
    {
      "number": 303,
      "title": "Range Sum Query - Immutable",
      "relation": "similar_to",
      "pattern": "binary indexed or segment tree"
    },
    {
      "number": 308,
      "title": "Range Sum Query 2D - Mutable",
      "relation": "similar_to",
      "pattern": "binary indexed or segment tree"
    },
    {
      "number": 315,
      "title": "Count of Smaller Numbers After Self",
      "relation": "similar_to",
      "pattern": "binary indexed or segment tree"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Operation",
      "text": "Store minimum or maximum instead of a sum for other queries."
    },
    {
      "name": "Range updates",
      "text": "Add lazy propagation to update whole ranges."
    }
  ],
  "patterns": [
    {
      "name": "Logarithmic path",
      "text": "An update and a query each walk a root-to-leaf style path."
    },
    {
      "name": "Store the delta",
      "text": "Apply the difference to ancestors rather than recomputing."
    }
  ]
};
