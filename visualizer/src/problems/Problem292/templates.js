// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Game Theory",
  "pattern": "Losing positions by modulus",
  "templateName": "nim-game",
  "title": "Nim Game",
  "similarProblems": [
    {
      "number": 877,
      "title": "Stone Game",
      "relation": "similar_to",
      "pattern": "losing positions by modulus"
    },
    {
      "number": 294,
      "title": "Flip Game II",
      "relation": "similar_to",
      "pattern": "losing positions by modulus"
    },
    {
      "number": 486,
      "title": "Predict the Winner",
      "relation": "similar_to",
      "pattern": "losing positions by modulus"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Take range",
      "text": "If players take one to k stones, the losing sizes are multiples of k plus one."
    },
    {
      "name": "Last-move rule",
      "text": "Reverse who wins when taking the last stone loses."
    }
  ],
  "patterns": [
    {
      "name": "Win or lose table",
      "text": "Fill a small table and read the repeating period."
    },
    {
      "name": "Mirror strategy",
      "text": "The second player answers each move to restore a multiple of the period."
    }
  ]
};
