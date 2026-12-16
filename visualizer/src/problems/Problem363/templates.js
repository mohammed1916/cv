// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Dynamic Programming",
  "pattern": "Row pair compression",
  "templateName": "max-sum-of-rectangle-no-larger-than-k",
  "title": "Max Sum of Rectangle No Larger Than K",
  "similarProblems": [
    {
      "number": 304,
      "title": "Range Sum Query 2D - Immutable",
      "relation": "similar_to",
      "pattern": "row pair compression"
    },
    {
      "number": 85,
      "title": "Maximal Rectangle",
      "relation": "similar_to",
      "pattern": "row pair compression"
    },
    {
      "number": 1074,
      "title": "Number of Submatrices That Sum to Target",
      "relation": "similar_to",
      "pattern": "row pair compression"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Shape",
      "text": "Compress columns instead when there are fewer columns."
    },
    {
      "name": "Bound",
      "text": "Change the limit to find the smallest rectangle at least k."
    }
  ],
  "patterns": [
    {
      "name": "Compress to 1D",
      "text": "A fixed pair of rows reduces the problem to an array."
    },
    {
      "name": "Ordered prefixes",
      "text": "Look up the smallest prefix at least current minus k."
    }
  ]
};
