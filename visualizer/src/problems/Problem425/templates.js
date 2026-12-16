// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Trie",
  "pattern": "Prefix-guided backtracking",
  "templateName": "problem425-word-squares",
  "title": "Word Squares",
  "similarProblems": [
    {
      "number": 212,
      "title": "Word Search II",
      "relation": "similar_to",
      "pattern": "trie with backtracking"
    },
    {
      "number": 422,
      "title": "Valid Word Square",
      "relation": "similar_to",
      "pattern": "check the same symmetry"
    },
    {
      "number": 51,
      "title": "N-Queens",
      "relation": "similar_to",
      "pattern": "row-by-row backtracking"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Prefix lookup",
      "text": "Use a map from prefix to words instead of a trie."
    },
    {
      "name": "Count only",
      "text": "Return the number of squares by counting leaves."
    }
  ],
  "patterns": [
    {
      "name": "Prefix from columns",
      "text": "The next row must start with the column letters so far."
    },
    {
      "name": "Backtrack",
      "text": "Undo the last row when no word fits."
    }
  ]
};
