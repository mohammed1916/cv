// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Greedy",
  "pattern": "Greedy reach extension",
  "templateName": "patching-array",
  "title": "Patching Array",
  "similarProblems": [
    {
      "number": 1798,
      "title": "Maximum Number of Consecutive Values You Can Make",
      "relation": "similar_to",
      "pattern": "greedy reach extension"
    },
    {
      "number": 55,
      "title": "Jump Game",
      "relation": "similar_to",
      "pattern": "greedy reach extension"
    },
    {
      "number": 45,
      "title": "Jump Game II",
      "relation": "similar_to",
      "pattern": "greedy reach extension"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Cover rule",
      "text": "Change the target range to a different sum interval."
    },
    {
      "name": "Coin set",
      "text": "The same reach idea tests whether a coin system covers a range."
    }
  ],
  "patterns": [
    {
      "name": "Reach invariant",
      "text": "All sums up to reach are formable."
    },
    {
      "name": "Double on patch",
      "text": "Adding reach plus one doubles the coverage."
    }
  ]
};
