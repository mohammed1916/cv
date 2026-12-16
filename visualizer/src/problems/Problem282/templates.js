// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Backtracking",
  "pattern": "Backtracking with the last term",
  "templateName": "expression-add-operators",
  "title": "Expression Add Operators",
  "similarProblems": [
    {
      "number": 227,
      "title": "Basic Calculator II",
      "relation": "similar_to",
      "pattern": "backtracking with the last term"
    },
    {
      "number": 241,
      "title": "Different Ways to Add Parentheses",
      "relation": "similar_to",
      "pattern": "backtracking with the last term"
    },
    {
      "number": 494,
      "title": "Target Sum",
      "relation": "similar_to",
      "pattern": "backtracking with the last term"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Operator set",
      "text": "Add or remove operators by extending the list of choices tried at each slice."
    },
    {
      "name": "Target check",
      "text": "Return one answer or all answers by stopping or collecting at the end of the digits."
    }
  ],
  "patterns": [
    {
      "name": "Last-term carry",
      "text": "Remember the previous multiplied term so a star can undo and redo it without a parser."
    },
    {
      "name": "Leading-zero guard",
      "text": "Skip any slice longer than one digit that starts with zero."
    }
  ]
};
