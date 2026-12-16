// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Dynamic Programming",
  "pattern": "Tree DP take or skip",
  "templateName": "house-robber-iii",
  "title": "House Robber III",
  "similarProblems": [
    {
      "number": 198,
      "title": "House Robber",
      "relation": "similar_to",
      "pattern": "tree dp take or skip"
    },
    {
      "number": 213,
      "title": "House Robber II",
      "relation": "similar_to",
      "pattern": "tree dp take or skip"
    },
    {
      "number": 968,
      "title": "Binary Tree Cameras",
      "relation": "similar_to",
      "pattern": "tree dp take or skip"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Constraint",
      "text": "Change the adjacency rule to a distance of two for other tree problems."
    },
    {
      "name": "Weights",
      "text": "Use weights instead of values."
    }
  ],
  "patterns": [
    {
      "name": "Pair of results",
      "text": "Each node reports best if taken and best if skipped."
    },
    {
      "name": "Skip allows free children",
      "text": "A skipped node takes the better option of each child."
    }
  ]
};
