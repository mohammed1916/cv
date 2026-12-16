// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Rotation difference",
  "templateName": "problem396-rotate-function",
  "title": "Rotate Function",
  "similarProblems": [
    {
      "number": 189,
      "title": "Rotate Array",
      "relation": "similar_to",
      "pattern": "rotation of an array"
    },
    {
      "number": 238,
      "title": "Product of Array Except Self",
      "relation": "similar_to",
      "pattern": "reuse of a running total"
    },
    {
      "number": 53,
      "title": "Maximum Subarray",
      "relation": "similar_to",
      "pattern": "one pass keeping the best value"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Rotation direction",
      "text": "Reverse the update when rotating the other way."
    },
    {
      "name": "Weights",
      "text": "Change the weights from the index to a custom weight list."
    }
  ],
  "patterns": [
    {
      "name": "Incremental update",
      "text": "F(k) = F(k-1) + sum - n * last element."
    },
    {
      "name": "Avoid recomputation",
      "text": "Each rotation costs constant time after the first."
    }
  ]
};
