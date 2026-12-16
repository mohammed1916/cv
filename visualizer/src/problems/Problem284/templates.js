// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Design",
  "pattern": "Lookahead cache",
  "templateName": "peeking-iterator",
  "title": "Peeking Iterator",
  "similarProblems": [
    {
      "number": 173,
      "title": "Binary Search Tree Iterator",
      "relation": "similar_to",
      "pattern": "lookahead cache"
    },
    {
      "number": 341,
      "title": "Flatten Nested List Iterator",
      "relation": "similar_to",
      "pattern": "lookahead cache"
    },
    {
      "number": 146,
      "title": "LRU Cache",
      "relation": "similar_to",
      "pattern": "lookahead cache"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Cache depth",
      "text": "Cache more than one value to support a deeper peek."
    },
    {
      "name": "Source type",
      "text": "Wrap any iterator by keeping its next value in a slot."
    }
  ],
  "patterns": [
    {
      "name": "One-slot buffer",
      "text": "Hold the next element in advance so peeking never advances the source."
    },
    {
      "name": "Lazy refill",
      "text": "Refill the buffer only after next consumes it."
    }
  ]
};
