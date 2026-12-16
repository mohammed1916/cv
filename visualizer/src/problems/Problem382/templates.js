// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "LinkedList",
  "pattern": "Reservoir sampling",
  "templateName": "problem382-linked-list-random-node",
  "title": "Linked List Random Node",
  "similarProblems": [
    {
      "number": 398,
      "title": "Random Pick Index",
      "relation": "similar_to",
      "pattern": "reservoir sampling over matching entries"
    },
    {
      "number": 384,
      "title": "Shuffle an Array",
      "relation": "similar_to",
      "pattern": "uniform random choice"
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
      "name": "Sample size",
      "text": "For k samples, keep a reservoir of k and replace a random slot with probability k over i."
    },
    {
      "name": "Known length",
      "text": "If the length is known, pick one random index directly."
    }
  ],
  "patterns": [
    {
      "name": "One pass, no length",
      "text": "The probability trick avoids counting nodes first."
    },
    {
      "name": "Equal survival",
      "text": "Every node ends with probability 1 over n."
    }
  ]
};
