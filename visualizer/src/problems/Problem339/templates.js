// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "DFS",
  "pattern": "Depth-first with depth argument",
  "templateName": "nested-list-weight-sum",
  "title": "Nested List Weight Sum",
  "similarProblems": [
    {
      "number": 364,
      "title": "Nested List Weight Sum II",
      "relation": "similar_to",
      "pattern": "depth-first with depth argument"
    },
    {
      "number": 341,
      "title": "Flatten Nested List Iterator",
      "relation": "similar_to",
      "pattern": "depth-first with depth argument"
    },
    {
      "number": 385,
      "title": "Mini Parser",
      "relation": "similar_to",
      "pattern": "depth-first with depth argument"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Weights",
      "text": "Weight by height from the bottom for the inverse variant."
    },
    {
      "name": "Iterative",
      "text": "Use a queue per level instead of recursion."
    }
  ],
  "patterns": [
    {
      "name": "Depth parameter",
      "text": "The weight is the level at which an integer sits."
    },
    {
      "name": "Level order alternative",
      "text": "Process one nesting level at a time."
    }
  ]
};
