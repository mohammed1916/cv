// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "HashTable",
  "pattern": "Pairs plus one centre",
  "templateName": "problem409-longest-palindrome",
  "title": "Longest Palindrome",
  "similarProblems": [
    {
      "number": 266,
      "title": "Palindrome Permutation",
      "relation": "similar_to",
      "pattern": "odd counts decide palindrome feasibility"
    },
    {
      "number": 5,
      "title": "Longest Palindromic Substring",
      "relation": "similar_to",
      "pattern": "palindrome structure"
    },
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "count letters in a table"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Output the string",
      "text": "Place half of each pair on both sides to build the palindrome itself."
    },
    {
      "name": "Substring version",
      "text": "A substring palindrome needs contiguity and uses expansion instead."
    }
  ],
  "patterns": [
    {
      "name": "Pairs are free",
      "text": "Even parts of every count are always usable."
    },
    {
      "name": "One centre",
      "text": "At most one letter may have an unpaired use."
    }
  ]
};
