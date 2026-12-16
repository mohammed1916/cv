// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Greedy",
  "pattern": "Repair cost by case",
  "templateName": "problem420-strong-password-checker",
  "title": "Strong Password Checker",
  "similarProblems": [
    {
      "number": 2299,
      "title": "Strong Password Checker II",
      "relation": "similar_to",
      "pattern": "password rule checking"
    },
    {
      "number": 767,
      "title": "Reorganize String",
      "relation": "similar_to",
      "pattern": "breaking repeats of a letter"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Rule limits",
      "text": "Update the length bounds and the required character types."
    },
    {
      "name": "Repeat length",
      "text": "Change the maximum run length and the divisor used for replacements."
    }
  ],
  "patterns": [
    {
      "name": "Three cases by length",
      "text": "Under 6, 6 to 20, over 20 each use a different rule."
    },
    {
      "name": "Break runs cheaply",
      "text": "Delete to turn a run of length mod 3 into a cheaper replacement."
    }
  ]
};
