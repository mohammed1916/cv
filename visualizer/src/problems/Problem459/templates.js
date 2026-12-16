// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "String",
  "pattern": "Doubling trick",
  "templateName": "problem459-repeated-substring-pattern",
  "title": "Repeated Substring Pattern",
  "similarProblems": [
    {
      "number": 28,
      "title": "Find the Index of the First Occurrence in a String",
      "relation": "similar_to",
      "pattern": "string matching"
    },
    {
      "number": 686,
      "title": "Repeated String Match",
      "relation": "similar_to",
      "pattern": "repetition of a string"
    },
    {
      "number": 214,
      "title": "Shortest Palindrome",
      "relation": "similar_to",
      "pattern": "prefix function reasoning"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Prefix function",
      "text": "Use the longest border to test periodicity directly."
    },
    {
      "name": "Block divisors",
      "text": "Try each divisor of the length as a block size."
    }
  ],
  "patterns": [
    {
      "name": "Doubled string",
      "text": "A rotation equal to the string means a repeating block."
    },
    {
      "name": "Border length",
      "text": "If n minus the border divides n, the block repeats."
    }
  ]
};
