// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a substitution that turns two equations into one, followed by integer and sign checks.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a pair of values that meets a fixed total' },
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'arithmetic on two quantities with a carry rule' },
  { number: 1512, title: 'Number of Good Pairs', relation: 'similar_to', pattern: 'counting pairs that satisfy a condition' },
];

export const template = {
  category: 'Math',
  pattern: 'Solve two linear equations',
  templateName: 'linear-equations-two-unknowns',
  title: 'Number of burgers with no waste of ingredients',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other rates', text: 'Change the ingredient amounts per burger; the solve stays the same.' },
    { name: 'Search instead', text: 'Try each count and check the other, when a solve is not wanted.' },
    { name: 'Integer check', text: 'Reject answers that are fractions or negative.' },
  ],
  patterns: [
    { name: 'Substitute one unknown', text: 'Replace one count with the other to get one equation.' },
    { name: 'Check parity', text: 'The tomato count must be even before halving.' },
    { name: 'Check both signs', text: 'Both counts must be zero or more.' },
  ],
};
