// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "BinarySearch",
  "pattern": "Triangular numbers",
  "templateName": "problem441-arranging-coins",
  "title": "Arranging Coins",
  "similarProblems": [
    {
      "number": 69,
      "title": "Sqrt(x)",
      "relation": "similar_to",
      "pattern": "binary search on a square-like function"
    },
    {
      "number": 367,
      "title": "Valid Perfect Square",
      "relation": "similar_to",
      "pattern": "binary search on a square-like function"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Closed form",
      "text": "Solve the quadratic with a square root and adjust for rounding."
    },
    {
      "name": "Different shape",
      "text": "Change the cost per row and the sum formula follows."
    }
  ],
  "patterns": [
    {
      "name": "Monotone function",
      "text": "The row sum grows with k, so binary search applies."
    },
    {
      "name": "Avoid overflow",
      "text": "Compare with integer arithmetic, not floats."
    }
  ]
};
