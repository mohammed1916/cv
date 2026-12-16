// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": null,
  "pattern": "Array plus index map",
  "templateName": "problem380-insert-delete-getrandom-o1",
  "title": "Insert Delete GetRandom O(1)",
  "similarProblems": [
    {
      "number": 381,
      "title": "Insert Delete GetRandom O(1) - Duplicates allowed",
      "relation": "variation_of",
      "pattern": "same swap trick with index sets"
    },
    {
      "number": 146,
      "title": "LRU Cache",
      "relation": "similar_to",
      "pattern": "hash map plus a second structure"
    },
    {
      "number": 706,
      "title": "Design HashMap",
      "relation": "similar_to",
      "pattern": "constant-time keyed access"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Duplicates",
      "text": "Store a set of positions per value to allow repeated values."
    },
    {
      "name": "Weighted pick",
      "text": "Pick from a prefix-sum array instead of uniformly."
    }
  ],
  "patterns": [
    {
      "name": "Swap with last",
      "text": "Removal from the middle becomes constant time."
    },
    {
      "name": "Map keeps positions",
      "text": "The map from value to index must be fixed after each swap."
    }
  ]
};
