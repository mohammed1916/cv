// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Hash Table",
  "pattern": "Exact matches then digit counts",
  "templateName": "bulls-and-cows",
  "title": "Bulls and Cows",
  "similarProblems": [
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "exact matches then digit counts"
    },
    {
      "number": 1347,
      "title": "Minimum Number of Steps to Make Two Strings Anagram",
      "relation": "similar_to",
      "pattern": "exact matches then digit counts"
    },
    {
      "number": 387,
      "title": "First Unique Character in a String",
      "relation": "similar_to",
      "pattern": "exact matches then digit counts"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Alphabet",
      "text": "Use a larger count table when the symbols are not digits."
    },
    {
      "name": "One pass",
      "text": "Track the running counts to finish in a single scan."
    }
  ],
  "patterns": [
    {
      "name": "Count arrays",
      "text": "A table of ten counters replaces a hash map."
    },
    {
      "name": "Remove exact first",
      "text": "Exact matches are removed before counting partial ones."
    }
  ]
};
