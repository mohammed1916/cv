// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Dynamic Programming",
  "pattern": "Split table or use threes",
  "templateName": "integer-break",
  "title": "Integer Break",
  "similarProblems": [
    {
      "number": 279,
      "title": "Perfect Squares",
      "relation": "similar_to",
      "pattern": "split table or use threes"
    },
    {
      "number": 70,
      "title": "Climbing Stairs",
      "relation": "similar_to",
      "pattern": "split table or use threes"
    },
    {
      "number": 322,
      "title": "Coin Change",
      "relation": "similar_to",
      "pattern": "split table or use threes"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Closed form",
      "text": "Use as many threes as possible, and one two or two twos otherwise."
    },
    {
      "name": "Parts",
      "text": "Limit the number of parts for another variant."
    }
  ],
  "patterns": [
    {
      "name": "Best of break or keep",
      "text": "Each part is either kept whole or broken further."
    },
    {
      "name": "Prefer threes",
      "text": "Threes give the largest product per unit."
    }
  ]
};
