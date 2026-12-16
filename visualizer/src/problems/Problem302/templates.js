// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Binary Search",
  "pattern": "Binary search on each edge",
  "templateName": "smallest-rectangle-enclosing-black-pixels",
  "title": "Smallest Rectangle Enclosing Black Pixels",
  "similarProblems": [
    {
      "number": 200,
      "title": "Number of Islands",
      "relation": "similar_to",
      "pattern": "binary search on each edge"
    },
    {
      "number": 695,
      "title": "Max Area of Island",
      "relation": "similar_to",
      "pattern": "binary search on each edge"
    },
    {
      "number": 74,
      "title": "Search a 2D Matrix",
      "relation": "similar_to",
      "pattern": "binary search on each edge"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Many regions",
      "text": "With several components, a binary search no longer works, so scan all cells."
    },
    {
      "name": "Boundary type",
      "text": "Search for the first row or column that contains a black cell."
    }
  ],
  "patterns": [
    {
      "name": "Monotone row test",
      "text": "Rows split into empty then nonempty, so a binary search finds the edge."
    },
    {
      "name": "Four searches",
      "text": "Top, bottom, left and right are independent searches."
    }
  ]
};
