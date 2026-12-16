// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Sorting",
  "pattern": "Sort then interleave halves",
  "templateName": "wiggle-sort-ii",
  "title": "Wiggle Sort II",
  "similarProblems": [
    {
      "number": 75,
      "title": "Sort Colors",
      "relation": "similar_to",
      "pattern": "sort then interleave halves"
    },
    {
      "number": 280,
      "title": "Wiggle Sort",
      "relation": "similar_to",
      "pattern": "sort then interleave halves"
    },
    {
      "number": 922,
      "title": "Sort Array By Parity II",
      "relation": "similar_to",
      "pattern": "sort then interleave halves"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Non-strict",
      "text": "Allow equal neighbours and a single pass swap suffices."
    },
    {
      "name": "In place",
      "text": "Use the quickselect median with a virtual index mapping."
    }
  ],
  "patterns": [
    {
      "name": "Reverse halves",
      "text": "Placing each half backwards separates equal values."
    },
    {
      "name": "Median split",
      "text": "Small half takes even slots, large half takes odd slots."
    }
  ]
};
