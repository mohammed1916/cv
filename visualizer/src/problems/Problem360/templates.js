// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Two Pointers",
  "pattern": "Two pointers on a parabola",
  "templateName": "sort-transformed-array",
  "title": "Sort Transformed Array",
  "similarProblems": [
    {
      "number": 977,
      "title": "Squares of a Sorted Array",
      "relation": "similar_to",
      "pattern": "two pointers on a parabola"
    },
    {
      "number": 88,
      "title": "Merge Sorted Array",
      "relation": "similar_to",
      "pattern": "two pointers on a parabola"
    },
    {
      "number": 21,
      "title": "Merge Two Sorted Lists",
      "relation": "similar_to",
      "pattern": "two pointers on a parabola"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Direction",
      "text": "Fill from the back for upward curves and the front for downward ones."
    },
    {
      "name": "Function",
      "text": "The idea works for any function that is convex or concave."
    }
  ],
  "patterns": [
    {
      "name": "Parabola is two sorted runs",
      "text": "The values rise on one side of the vertex and fall on the other."
    },
    {
      "name": "Fill from an end",
      "text": "The extreme value goes to one end of the output."
    }
  ]
};
