// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "DP",
  "pattern": "Reachable jump sizes",
  "templateName": "problem403-frog-jump",
  "title": "Frog Jump",
  "similarProblems": [
    {
      "number": 55,
      "title": "Jump Game",
      "relation": "similar_to",
      "pattern": "reachability by jumps"
    },
    {
      "number": 45,
      "title": "Jump Game II",
      "relation": "similar_to",
      "pattern": "minimum jumps to the end"
    },
    {
      "number": 70,
      "title": "Climbing Stairs",
      "relation": "similar_to",
      "pattern": "counting paths with step choices"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Memo or table",
      "text": "Use a set per stone or recursion with a memo on stone and jump."
    },
    {
      "name": "Jump rule",
      "text": "Change the allowed set of next jump sizes in one place."
    }
  ],
  "patterns": [
    {
      "name": "State is stone and jump",
      "text": "The pair decides all future moves."
    },
    {
      "name": "Hash lookup",
      "text": "Use a map from position to index for constant-time landing checks."
    }
  ]
};
