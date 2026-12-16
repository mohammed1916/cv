// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Backtracking",
  "pattern": "Fix first two terms and verify",
  "templateName": "additive-number",
  "title": "Additive Number",
  "similarProblems": [
    {
      "number": 93,
      "title": "Restore IP Addresses",
      "relation": "similar_to",
      "pattern": "fix first two terms and verify"
    },
    {
      "number": 842,
      "title": "Split Array into Fibonacci Sequence",
      "relation": "similar_to",
      "pattern": "fix first two terms and verify"
    },
    {
      "number": 91,
      "title": "Decode Ways",
      "relation": "similar_to",
      "pattern": "fix first two terms and verify"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Length limits",
      "text": "Cap the value to a fixed width when the string is huge."
    },
    {
      "name": "Output",
      "text": "Return the sequence instead of true or false."
    }
  ],
  "patterns": [
    {
      "name": "Two seeds decide all",
      "text": "After the first two numbers, the rest is forced."
    },
    {
      "name": "Big integers",
      "text": "Digit strings may exceed machine integer range."
    }
  ]
};
