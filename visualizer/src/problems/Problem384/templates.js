// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Array",
  "pattern": "Fisher-Yates shuffle",
  "templateName": "problem384-shuffle-an-array",
  "title": "Shuffle an Array",
  "similarProblems": [
    {
      "number": 382,
      "title": "Linked List Random Node",
      "relation": "similar_to",
      "pattern": "uniform random choice"
    },
    {
      "number": 398,
      "title": "Random Pick Index",
      "relation": "similar_to",
      "pattern": "uniform random choice among matches"
    },
    {
      "number": 528,
      "title": "Random Pick with Weight",
      "relation": "similar_to",
      "pattern": "random choice by weight"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Keep the original",
      "text": "Store a copy so reset is a plain copy."
    },
    {
      "name": "Partial shuffle",
      "text": "Stop after k swaps to sample k items without replacement."
    }
  ],
  "patterns": [
    {
      "name": "Shrinking pool",
      "text": "Each step fixes one position from the remaining ones."
    },
    {
      "name": "Equal probability",
      "text": "Every permutation has probability 1 over n factorial."
    }
  ]
};
