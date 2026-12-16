// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Backtracking",
  "pattern": "Keep or abbreviate choice",
  "templateName": "generalized-abbreviation",
  "title": "Generalized Abbreviation",
  "similarProblems": [
    {
      "number": 78,
      "title": "Subsets",
      "relation": "similar_to",
      "pattern": "keep or abbreviate choice"
    },
    {
      "number": 17,
      "title": "Letter Combinations of a Phone Number",
      "relation": "similar_to",
      "pattern": "keep or abbreviate choice"
    },
    {
      "number": 784,
      "title": "Letter Case Permutation",
      "relation": "similar_to",
      "pattern": "keep or abbreviate choice"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Adjacency",
      "text": "Forbid adjacent abbreviations for the stricter variant."
    },
    {
      "name": "Output",
      "text": "Count results using bit counting instead of listing them."
    }
  ],
  "patterns": [
    {
      "name": "Include or fold",
      "text": "Each position has two choices, so recursion makes a binary tree."
    },
    {
      "name": "Flush the count",
      "text": "Write the pending count before keeping the next letter."
    }
  ]
};
