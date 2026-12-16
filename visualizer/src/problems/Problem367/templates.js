// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Binary Search",
  "pattern": "Binary search on the root",
  "templateName": "valid-perfect-square",
  "title": "Valid Perfect Square",
  "similarProblems": [
    {
      "number": 69,
      "title": "Sqrt(x)",
      "relation": "similar_to",
      "pattern": "binary search on the root"
    },
    {
      "number": 633,
      "title": "Sum of Square Numbers",
      "relation": "similar_to",
      "pattern": "binary search on the root"
    },
    {
      "number": 441,
      "title": "Arranging Coins",
      "relation": "similar_to",
      "pattern": "binary search on the root"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Power",
      "text": "Search for a cube or another power with the same bounds."
    },
    {
      "name": "Newton",
      "text": "Newton's method converges in fewer steps."
    }
  ],
  "patterns": [
    {
      "name": "Monotone square",
      "text": "The square of an integer grows with it, so a binary search works."
    },
    {
      "name": "Odd sum identity",
      "text": "A square is a sum of consecutive odd numbers."
    }
  ]
};
