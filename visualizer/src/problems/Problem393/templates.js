// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "BitManipulation",
  "pattern": "Leading-bit check",
  "templateName": "problem393-utf-8-validation",
  "title": "UTF-8 Validation",
  "similarProblems": [
    {
      "number": 191,
      "title": "Number of 1 Bits",
      "relation": "similar_to",
      "pattern": "inspect bits with masks"
    },
    {
      "number": 190,
      "title": "Reverse Bits",
      "relation": "similar_to",
      "pattern": "bit-level manipulation"
    },
    {
      "number": 468,
      "title": "Validate IP Address",
      "relation": "similar_to",
      "pattern": "format validation by rule"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Longer encodings",
      "text": "Raise the maximum length by adding another leading-bits case."
    },
    {
      "name": "Strict range",
      "text": "Add checks for overlong and surrogate values for full validation."
    }
  ],
  "patterns": [
    {
      "name": "Mask and compare",
      "text": "Use bit masks to test the high bits."
    },
    {
      "name": "Remaining counter",
      "text": "Carry the number of continuation bytes still expected."
    }
  ]
};
