// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Digit blocks",
  "templateName": "problem400-nth-digit",
  "title": "Nth Digit",
  "similarProblems": [
    {
      "number": 233,
      "title": "Number of Digit One",
      "relation": "similar_to",
      "pattern": "digit-block counting"
    },
    {
      "number": 440,
      "title": "K-th Smallest in Lexicographical Order",
      "relation": "similar_to",
      "pattern": "counting by digit levels"
    },
    {
      "number": 357,
      "title": "Count Numbers with Unique Digits",
      "relation": "similar_to",
      "pattern": "counting by digit length"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Different base",
      "text": "Change ten to another base and the block sizes change with it."
    },
    {
      "name": "Position in number",
      "text": "Use integer division and the remainder to locate the number and digit."
    }
  ],
  "patterns": [
    {
      "name": "Skip by block",
      "text": "Skip entire digit-length blocks at once."
    },
    {
      "name": "Divide and mod",
      "text": "The quotient gives the number, the remainder gives the digit."
    }
  ]
};
