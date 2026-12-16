// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "BitManipulation",
  "pattern": "Count difference",
  "templateName": "problem389-find-the-difference",
  "title": "Find the Difference",
  "similarProblems": [
    {
      "number": 136,
      "title": "Single Number",
      "relation": "similar_to",
      "pattern": "XOR cancels pairs"
    },
    {
      "number": 242,
      "title": "Valid Anagram",
      "relation": "similar_to",
      "pattern": "compare letter counts"
    },
    {
      "number": 268,
      "title": "Missing Number",
      "relation": "similar_to",
      "pattern": "find the one value that does not cancel"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "XOR or sum",
      "text": "Sum of codes also works: the difference of totals is the extra letter."
    },
    {
      "name": "Counts",
      "text": "Use a count table if more than one extra letter is allowed."
    }
  ],
  "patterns": [
    {
      "name": "Cancellation",
      "text": "Equal items cancel, leaving the odd one out."
    },
    {
      "name": "Single pass",
      "text": "Process both strings in one pass with constant space."
    }
  ]
};
