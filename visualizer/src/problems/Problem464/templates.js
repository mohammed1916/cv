// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "DP",
  "pattern": "Bitmask game",
  "templateName": "problem464-can-i-win",
  "title": "Can I Win",
  "similarProblems": [
    {
      "number": 486,
      "title": "Predict the Winner",
      "relation": "similar_to",
      "pattern": "two-player game DP"
    },
    {
      "number": 877,
      "title": "Stone Game",
      "relation": "similar_to",
      "pattern": "two-player game DP"
    },
    {
      "number": 375,
      "title": "Guess Number Higher or Lower II",
      "relation": "similar_to",
      "pattern": "game DP with a worst case"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Reuse allowed",
      "text": "Without the used set, the state becomes the remaining total only."
    },
    {
      "name": "Bit width",
      "text": "A bitmask of 20 bits has about a million states."
    }
  ],
  "patterns": [
    {
      "name": "State is the used mask",
      "text": "The remaining total follows from the mask."
    },
    {
      "name": "Win if opponent loses",
      "text": "A move wins when it reaches the target or leaves a losing state."
    }
  ]
};
