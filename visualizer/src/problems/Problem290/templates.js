// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Hash Table",
  "pattern": "Two-way mapping",
  "templateName": "word-pattern",
  "title": "Word Pattern",
  "similarProblems": [
    {
      "number": 205,
      "title": "Isomorphic Strings",
      "relation": "similar_to",
      "pattern": "two-way mapping"
    },
    {
      "number": 291,
      "title": "Word Pattern II",
      "relation": "similar_to",
      "pattern": "two-way mapping"
    },
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "two-way mapping"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Direction",
      "text": "Check only one map when the match can be many to one."
    },
    {
      "name": "Token source",
      "text": "Split on another delimiter or compare characters instead of words."
    }
  ],
  "patterns": [
    {
      "name": "Bijection check",
      "text": "Two maps or one map plus a set of used targets enforce one-to-one."
    },
    {
      "name": "First-seen index",
      "text": "Comparing first positions of each item is an equivalent test."
    }
  ]
};
