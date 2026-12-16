// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Prefix Sum",
  "pattern": "2D prefix sums",
  "templateName": "range-sum-query-2d-immutable",
  "title": "Range Sum Query 2D - Immutable",
  "similarProblems": [
    {
      "number": 303,
      "title": "Range Sum Query - Immutable",
      "relation": "similar_to",
      "pattern": "2d prefix sums"
    },
    {
      "number": 308,
      "title": "Range Sum Query 2D - Mutable",
      "relation": "similar_to",
      "pattern": "2d prefix sums"
    },
    {
      "number": 221,
      "title": "Maximal Square",
      "relation": "similar_to",
      "pattern": "2d prefix sums"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Updates",
      "text": "Use a 2D Fenwick tree when cells change."
    },
    {
      "name": "Shape",
      "text": "The same table counts cells of a given kind inside a region."
    }
  ],
  "patterns": [
    {
      "name": "Inclusion and exclusion",
      "text": "Whole minus top strip minus left strip plus the doubly subtracted corner."
    },
    {
      "name": "Padded border",
      "text": "An extra row and column of zeros avoids edge checks."
    }
  ]
};
