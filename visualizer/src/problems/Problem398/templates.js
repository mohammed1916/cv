// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "HashTable",
  "pattern": "Reservoir over matches",
  "templateName": "problem398-random-pick-index",
  "title": "Random Pick Index",
  "similarProblems": [
    {
      "number": 382,
      "title": "Linked List Random Node",
      "relation": "similar_to",
      "pattern": "reservoir sampling"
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
      "name": "Index map",
      "text": "Store positions per value for constant-time picks when calls are many."
    },
    {
      "name": "Memory",
      "text": "Reservoir sampling uses no extra memory per call."
    }
  ],
  "patterns": [
    {
      "name": "Count matches only",
      "text": "Only matching entries enter the reservoir."
    },
    {
      "name": "Equal chance",
      "text": "Each match survives with probability 1 over the match count."
    }
  ]
};
