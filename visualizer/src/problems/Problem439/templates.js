// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Stack",
  "pattern": "Right-to-left evaluation",
  "templateName": "problem439-ternary-expression-parser",
  "title": "Ternary Expression Parser",
  "similarProblems": [
    {
      "number": 224,
      "title": "Basic Calculator",
      "relation": "similar_to",
      "pattern": "stack-based expression evaluation"
    },
    {
      "number": 150,
      "title": "Evaluate Reverse Polish Notation",
      "relation": "similar_to",
      "pattern": "stack-based evaluation"
    },
    {
      "number": 772,
      "title": "Basic Calculator III",
      "relation": "similar_to",
      "pattern": "nested expression evaluation"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Recursive",
      "text": "Use recursive descent for a more readable parser."
    },
    {
      "name": "Values",
      "text": "Extend digits to multi-digit values with extra parsing."
    }
  ],
  "patterns": [
    {
      "name": "Right associativity",
      "text": "Resolve the innermost condition first."
    },
    {
      "name": "Condition picks a branch",
      "text": "T selects the left value, F the right."
    }
  ]
};
