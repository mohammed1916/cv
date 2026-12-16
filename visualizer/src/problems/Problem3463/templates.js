// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Simulate the rounds',
  templateName: 'problem3463-main',
  title: 'Check If Digits Are Equal in String After Operations II',
  similarProblems: [
    { number: 3461, title: 'Check If Digits Are Equal in String After Operations I', relation: 'similar_to', pattern: 'same rule with a smaller input' },
    { number: 118, title: 'Pascal\'s Triangle', relation: 'similar_to', pattern: 'binomial weights from repeated neighbour sums' },
  ],
  code: python,
  commonChanges: [
    { name: 'Large input', text: 'Use binomial coefficients with Lucas on mod 2 and mod 5 instead of repeating the reduction.' },
    { name: 'Other modulus', text: 'Another modulus changes the digit rule and the combine step.' },
    { name: 'Difference rule', text: 'If neighbours are subtracted, signs alternate in the weights.' },
  ],
  patterns: [
    { name: 'Simulate the rounds', text: 'Apply each round to the digits in the visualization' },
  ],
};
