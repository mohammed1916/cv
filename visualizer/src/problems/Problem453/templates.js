// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Raise the others",
  "templateName": "problem453-minimum-moves-to-equal-array-elements",
  "title": "Minimum Moves to Equal Array Elements",
  "similarProblems": [
    {
      "number": 462,
      "title": "Minimum Moves to Equal Array Elements II",
      "relation": "variation_of",
      "pattern": "move one element at a time to the median"
    },
    {
      "number": 1217,
      "title": "Minimum Cost to Move Chips to The Same Position",
      "relation": "similar_to",
      "pattern": "equalise positions at minimum cost"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Single element moves",
      "text": "Moving one element by one leads to the median, not the minimum."
    },
    {
      "name": "Overflow",
      "text": "The sum of gaps can be large; use wide integers."
    }
  ],
  "patterns": [
    {
      "name": "Reverse the move",
      "text": "Adding to n-1 elements equals subtracting from one."
    },
    {
      "name": "Sum minus n times min",
      "text": "The answer is total minus length times the smallest value."
    }
  ]
};
