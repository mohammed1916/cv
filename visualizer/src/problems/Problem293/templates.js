// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Backtracking",
  "pattern": "Scan adjacent pairs",
  "templateName": "flip-game",
  "title": "Flip Game",
  "similarProblems": [
    {
      "number": 294,
      "title": "Flip Game II",
      "relation": "similar_to",
      "pattern": "scan adjacent pairs"
    },
    {
      "number": 22,
      "title": "Generate Parentheses",
      "relation": "similar_to",
      "pattern": "scan adjacent pairs"
    },
    {
      "number": 17,
      "title": "Letter Combinations of a Phone Number",
      "relation": "similar_to",
      "pattern": "scan adjacent pairs"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Pattern",
      "text": "Change the pair test to flip other patterns of neighbours."
    },
    {
      "name": "Several moves",
      "text": "Recurse on each result to explore longer sequences."
    }
  ],
  "patterns": [
    {
      "name": "Local rewrite",
      "text": "Each result differs from the input in exactly two positions."
    },
    {
      "name": "Ordered output",
      "text": "Scanning left to right yields results in a natural order."
    }
  ]
};
