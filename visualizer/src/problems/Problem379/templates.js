// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": null,
  "pattern": "Free-slot pool",
  "templateName": "problem379-design-phone-directory",
  "title": "Design Phone Directory",
  "similarProblems": [
    {
      "number": 380,
      "title": "Insert Delete GetRandom O(1)",
      "relation": "similar_to",
      "pattern": "set-like design with constant-time updates"
    },
    {
      "number": 146,
      "title": "LRU Cache",
      "relation": "similar_to",
      "pattern": "design with auxiliary structure"
    },
    {
      "number": 705,
      "title": "Design HashSet",
      "relation": "similar_to",
      "pattern": "membership structure"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Pool structure",
      "text": "Use a queue for the pool and a set for used slots."
    },
    {
      "name": "Release policy",
      "text": "Decide whether a released slot returns to the front or the back."
    }
  ],
  "patterns": [
    {
      "name": "Two views of one set",
      "text": "Keep both free and used views so every call is constant time."
    },
    {
      "name": "Validate before moving",
      "text": "Check membership first so a repeat call is harmless."
    }
  ]
};
