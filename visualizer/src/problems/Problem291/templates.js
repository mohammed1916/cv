// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Backtracking",
  "pattern": "Assign and undo mappings",
  "templateName": "word-pattern-ii",
  "title": "Word Pattern II",
  "similarProblems": [
    {
      "number": 290,
      "title": "Word Pattern",
      "relation": "similar_to",
      "pattern": "assign and undo mappings"
    },
    {
      "number": 140,
      "title": "Word Break II",
      "relation": "similar_to",
      "pattern": "assign and undo mappings"
    },
    {
      "number": 79,
      "title": "Word Search",
      "relation": "similar_to",
      "pattern": "assign and undo mappings"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Length bounds",
      "text": "Prune lengths when the remaining text is too short for the rest of the pattern."
    },
    {
      "name": "Output",
      "text": "Return the mapping instead of true or false by recording it on success."
    }
  ],
  "patterns": [
    {
      "name": "Try, recurse, undo",
      "text": "Assign a substring to the letter, recurse, then remove it."
    },
    {
      "name": "Used set",
      "text": "Track used substrings to keep the mapping one to one."
    }
  ]
};
