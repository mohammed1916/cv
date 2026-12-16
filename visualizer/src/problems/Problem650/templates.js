// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Prime factor sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 651, title: '4 Keys Keyboard', relation: 'similar_to', pattern: 'a keyboard step count with copy and paste' },
  { number: 279, title: 'Perfect Squares', relation: 'similar_to', pattern: 'builds a number from smaller parts with a minimum count' },
  { number: 343, title: 'Integer Break', relation: 'similar_to', pattern: 'splits a number into factors to optimize a total' },
];

export const template = {
  category: 'Math',
  pattern: 'Prime factor sum',
  templateName: 'prime-factor-sum',
  title: '2 Keys Keyboard',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Table version', text: 'Use a table of best counts over divisors.' },
    { name: 'Other keys', text: 'Change the costs of copy and paste in the factor rule.' },
  ],
  patterns: [
    { name: 'Factor as cost', text: 'A factor d costs d steps: one copy and d - 1 pastes.' },
    { name: 'Smallest first', text: 'Splitting into primes keeps the total smallest.' },
  ],
};
