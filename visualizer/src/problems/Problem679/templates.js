// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Combine pairs and recurse.
import { python } from './algorithm';

const SIMILAR = [
  { number: 282, title: 'Expression Add Operators', relation: 'similar_to', pattern: 'tries operators between numbers to reach a target' },
  { number: 241, title: 'Different Ways to Add Parentheses', relation: 'similar_to', pattern: 'tries every way to group an expression' },
  { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'builds valid groupings by recursion' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Combine pairs and recurse',
  templateName: 'combine-pairs-backtrack',
  title: '24 Game',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other target', text: 'Change the target value and the number list.' },
    { name: 'Exact fractions', text: 'Use fractions instead of a small tolerance.' },
  ],
  patterns: [
    { name: 'Reduce the list', text: 'Each step replaces two numbers with one result.' },
    { name: 'Tolerance', text: 'Compare with a small tolerance because of division.' },
  ],
};
