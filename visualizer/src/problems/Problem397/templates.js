// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Greedy",
  "pattern": "Halve or step",
  "templateName": "problem397-integer-replacement",
  "title": "Integer Replacement",
  "similarProblems": [
    {
      "number": 343,
      "title": "Integer Break",
      "relation": "similar_to",
      "pattern": "number decomposition with a greedy rule"
    },
    {
      "number": 650,
      "title": "2 Keys Keyboard",
      "relation": "similar_to",
      "pattern": "minimum operations to reach n"
    },
    {
      "number": 191,
      "title": "Number of 1 Bits",
      "relation": "similar_to",
      "pattern": "binary representation matters"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Memoised search",
      "text": "Use recursion with a cache for a safe but slower approach."
    },
    {
      "name": "Allowed moves",
      "text": "Change the allowed steps and the greedy tie rule must be rechecked."
    }
  ],
  "patterns": [
    {
      "name": "Bit view",
      "text": "Look at the lowest two bits to choose the move."
    },
    {
      "name": "Special case",
      "text": "Check small values separately from the greedy rule."
    }
  ]
};
