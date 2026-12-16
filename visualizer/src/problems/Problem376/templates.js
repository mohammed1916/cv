// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "DP",
  "pattern": "Alternating run length",
  "templateName": "problem376-wiggle-subsequence",
  "title": "Wiggle Subsequence",
  "similarProblems": [
    {
      "number": 300,
      "title": "Longest Increasing Subsequence",
      "relation": "similar_to",
      "pattern": "subsequence length DP"
    },
    {
      "number": 53,
      "title": "Maximum Subarray",
      "relation": "similar_to",
      "pattern": "one pass keeping a running state"
    },
    {
      "number": 646,
      "title": "Maximum Length of Pair Chain",
      "relation": "similar_to",
      "pattern": "greedy extension of a chain"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Two counters",
      "text": "Keep one length ending with a rise and one ending with a fall."
    },
    {
      "name": "Strictness",
      "text": "Decide whether equal differences count as a turn."
    }
  ],
  "patterns": [
    {
      "name": "Greedy peaks",
      "text": "Counting the turning points gives the same length as the full DP."
    },
    {
      "name": "State per sign",
      "text": "Track the best length for each direction of the last step."
    }
  ]
};
