// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Halving survivors",
  "templateName": "problem390-elimination-game",
  "title": "Elimination Game",
  "similarProblems": [
    {
      "number": 1823,
      "title": "Find the Winner of the Circular Game",
      "relation": "similar_to",
      "pattern": "elimination with a closed form"
    },
    {
      "number": 441,
      "title": "Arranging Coins",
      "relation": "similar_to",
      "pattern": "solve by arithmetic instead of simulation"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Start from the right",
      "text": "Reverse the direction rule to start from the other end."
    },
    {
      "name": "Step change",
      "text": "Change the removal gap and update the step multiplier accordingly."
    }
  ],
  "patterns": [
    {
      "name": "Head and step",
      "text": "The state is the first survivor and the spacing, not the list."
    },
    {
      "name": "Logarithmic rounds",
      "text": "The number of rounds is about log2 of n."
    }
  ]
};
