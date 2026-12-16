// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Divide out the base",
  "templateName": "power-of-three",
  "title": "Power of Three",
  "similarProblems": [
    {
      "number": 231,
      "title": "Power of Two",
      "relation": "similar_to",
      "pattern": "divide out the base"
    },
    {
      "number": 342,
      "title": "Power of Four",
      "relation": "similar_to",
      "pattern": "divide out the base"
    },
    {
      "number": 1780,
      "title": "Check if Number is a Sum of Powers of Three",
      "relation": "similar_to",
      "pattern": "divide out the base"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Base",
      "text": "Replace three with another base and the same loop applies."
    },
    {
      "name": "Loop free",
      "text": "Use the largest power divisibility check for constant time."
    }
  ],
  "patterns": [
    {
      "name": "Repeated division",
      "text": "A power of three divides down to one with no remainder."
    },
    {
      "name": "Maximum power divides",
      "text": "Every smaller power divides the largest one that fits."
    }
  ]
};
