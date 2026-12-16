// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "TwoPointers",
  "pattern": "Digits as skips",
  "templateName": "problem408-valid-word-abbreviation",
  "title": "Valid Word Abbreviation",
  "similarProblems": [
    {
      "number": 392,
      "title": "Is Subsequence",
      "relation": "similar_to",
      "pattern": "two pointers over two strings"
    },
    {
      "number": 125,
      "title": "Valid Palindrome",
      "relation": "similar_to",
      "pattern": "two-pointer string check"
    },
    {
      "number": 844,
      "title": "Backspace String Compare",
      "relation": "similar_to",
      "pattern": "walk two strings with special tokens"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Generate",
      "text": "Produce every abbreviation by backtracking instead of checking one."
    },
    {
      "name": "Multi-digit",
      "text": "Read digit runs as a single number."
    }
  ],
  "patterns": [
    {
      "name": "Parse numbers inline",
      "text": "Gather the full number before jumping the pointer."
    },
    {
      "name": "End together",
      "text": "Both pointers must finish together."
    }
  ]
};
