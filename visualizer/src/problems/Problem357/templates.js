// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Combinatorics",
  "pattern": "Digit choices product",
  "templateName": "count-numbers-with-unique-digits",
  "title": "Count Numbers with Unique Digits",
  "similarProblems": [
    {
      "number": 46,
      "title": "Permutations",
      "relation": "similar_to",
      "pattern": "digit choices product"
    },
    {
      "number": 902,
      "title": "Numbers At Most N Given Digit Set",
      "relation": "similar_to",
      "pattern": "digit choices product"
    },
    {
      "number": 233,
      "title": "Number of Digit One",
      "relation": "similar_to",
      "pattern": "digit choices product"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Base",
      "text": "Change the digit alphabet and the product shrinks accordingly."
    },
    {
      "name": "Upper limit",
      "text": "Switch to digit DP for a limit that is not a power of ten."
    }
  ],
  "patterns": [
    {
      "name": "Shrinking choices",
      "text": "Each next digit has one fewer option than the last."
    },
    {
      "name": "Leading digit",
      "text": "The first digit cannot be zero."
    }
  ]
};
