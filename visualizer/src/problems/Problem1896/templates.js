// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a parse that keeps, for each group, the cost to make its value true and the cost to make it false.
import { python } from './algorithm';

const SIMILAR = [
  { number: 224, title: 'Basic Calculator', relation: 'similar_to', pattern: 'a stack of pending results for nested groups' },
  { number: 150, title: 'Evaluate Reverse Polish Notation', relation: 'similar_to', pattern: 'a stack that evaluates operators' },
  { number: 227, title: 'Basic Calculator II', relation: 'similar_to', pattern: 'operators with precedence on a stack' },
];

export const template = {
  category: 'Stack',
  pattern: 'Operator tree with cost of flips',
  templateName: 'expression-flip-cost',
  title: 'Minimum cost to change the final value of expression',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other costs', text: 'Change the cost of each flip.' },
    { name: 'Value check', text: 'Return the cost of a target value.' },
    { name: 'Operators', text: 'Add operators to the same evaluation rule.' },
  ],
  patterns: [
    { name: 'Parse as a tree', text: 'Each group keeps the cost to make it true and false.' },
    { name: 'Combine children', text: 'A pair of children combines with the operator rule for each value.' },
    { name: 'Return both costs', text: 'Each group returns the cost for each final value.' },
  ],
};
