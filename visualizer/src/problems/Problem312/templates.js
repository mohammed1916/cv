// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Dynamic Programming",
  "pattern": "Interval DP on the last burst",
  "templateName": "burst-balloons",
  "title": "Burst Balloons",
  "similarProblems": [
    {
      "number": 1039,
      "title": "Minimum Score Triangulation of Polygon",
      "relation": "similar_to",
      "pattern": "interval dp on the last burst"
    },
    {
      "number": 375,
      "title": "Guess Number Higher or Lower II",
      "relation": "similar_to",
      "pattern": "interval dp on the last burst"
    },
    {
      "number": 1000,
      "title": "Minimum Cost to Merge Stones",
      "relation": "similar_to",
      "pattern": "interval dp on the last burst"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Merge cost",
      "text": "Change the gain formula for other interval merges."
    },
    {
      "name": "Direction",
      "text": "Choosing the last item avoids dependence between halves."
    }
  ],
  "patterns": [
    {
      "name": "Last element splits independently",
      "text": "The last balloon in a range separates left and right subproblems."
    },
    {
      "name": "Padded ends",
      "text": "Add a one on both sides to remove edge cases."
    }
  ]
};
