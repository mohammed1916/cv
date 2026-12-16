// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 202, title: 'Happy Number', relation: 'similar_to', pattern: 'digit power sum' },
  { number: 258, title: 'Add Digits', relation: 'similar_to', pattern: 'digit power sum' },
  { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'digit power sum' },
];

export const template = {
  category: 'Math',
  pattern: 'Digit power sum',
  templateName: 'digit-power-sum',
  title: 'Armstrong Number',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Exponent', text: 'Use the digit count as the power for this problem; other digit-sum problems change or fix the exponent.' },
    { name: 'Test', text: 'Compare the total with the original number instead of checking for a cycle or a single digit.' },
  ],
  patterns: [
    { name: 'Digit extraction', text: 'Peel digits with modulo and division, or convert to a string and read characters.' },
    { name: 'Accumulate then compare', text: 'Build a total in one pass and compare once at the end.' },
  ],
};
