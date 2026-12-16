// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Simulation",
  "pattern": "Rule table",
  "templateName": "problem412-fizz-buzz",
  "title": "Fizz Buzz",
  "similarProblems": [
    {
      "number": 1195,
      "title": "Fizz Buzz Multithreaded",
      "relation": "variation_of",
      "pattern": "same rule split among threads"
    },
    {
      "number": 258,
      "title": "Add Digits",
      "relation": "similar_to",
      "pattern": "simple numeric rule loop"
    },
    {
      "number": 202,
      "title": "Happy Number",
      "relation": "similar_to",
      "pattern": "repeated rule on numbers"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "More rules",
      "text": "Add more divisor and word pairs in a list to avoid nested ifs."
    },
    {
      "name": "No modulo",
      "text": "Keep counters for 3 and 5 instead of using modulo."
    }
  ],
  "patterns": [
    {
      "name": "Order of tests",
      "text": "Check the combined rule first."
    },
    {
      "name": "Table-driven",
      "text": "Store rules as data so a new rule is one new row."
    }
  ]
};
