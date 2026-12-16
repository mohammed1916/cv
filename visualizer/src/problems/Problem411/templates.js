// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Backtracking",
  "pattern": "Abbreviation search",
  "templateName": "problem411-minimum-unique-word-abbreviation",
  "title": "Minimum Unique Word Abbreviation",
  "similarProblems": [
    {
      "number": 320,
      "title": "Generalized Abbreviation",
      "relation": "similar_to",
      "pattern": "enumerate all abbreviations"
    },
    {
      "number": 408,
      "title": "Valid Word Abbreviation",
      "relation": "similar_to",
      "pattern": "check an abbreviation"
    },
    {
      "number": 527,
      "title": "Word Abbreviation",
      "relation": "similar_to",
      "pattern": "unique abbreviations"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Mask encoding",
      "text": "Encode which letters to keep as bits for fast matching."
    },
    {
      "name": "Length rule",
      "text": "Counting a number as one character changes the length cost."
    }
  ],
  "patterns": [
    {
      "name": "Bitmask of kept letters",
      "text": "A mask clashes with a word when it keeps the same letters."
    },
    {
      "name": "Prune by length",
      "text": "Ignore words of a different length."
    }
  ]
};
