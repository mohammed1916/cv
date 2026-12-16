// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Recursion',
  pattern: 'Recursive descent',
  templateName: "evaluate-valid-expressions",
  title: "Evaluate Valid Expressions",
  similarProblems: [
    { number: 224, title: 'Basic Calculator', relation: 'similar_to', pattern: 'evaluate an expression with nested parts' },
    { number: 150, title: 'Evaluate Reverse Polish Notation', relation: 'similar_to', pattern: 'apply an operator to two evaluated arguments' },
  ],
  code: python,
  commonChanges: [
    { name: 'More operators', text: 'Add a new case in the operator dispatch with its own rule.' },
    { name: 'Invalid input', text: 'Return a failure when a token or bracket does not fit the grammar.' },
  ],
  patterns: [
    { name: 'Parse then apply', text: 'Read the operator, evaluate each argument recursively, then apply the operator.' },
    { name: 'Edge case', text: 'Division needs a check for a zero divisor.' },
  ],
};
