// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the digits of each number by repeated division by ten, then tests whether the count is even.
import { python } from './algorithm';

const SIMILAR = [
  { number: 258, title: 'Add Digits', relation: 'similar_to', pattern: 'works on the digits of a number with repeated division' },
  { number: 1342, title: 'Number of Steps to Reduce a Number to Zero', relation: 'similar_to', pattern: 'a count based on the digits of a number' },
  { number: 2231, title: 'Largest Number After Digit Swaps by Parity', relation: 'similar_to', pattern: 'reads the digits of a number one at a time' },
];

export const template = {
  category: 'Digits',
  pattern: 'Digit count by repeated division',
  templateName: 'digit-count-division',
  title: 'Find numbers with even number of digits',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Odd count', text: 'Flip the parity test to count numbers with an odd number of digits.' },
    { name: 'String length', text: 'Convert each number to text and take its length; the parity test is the same.' },
    { name: 'Logarithm', text: 'Compute the digit count with a logarithm for large values.' },
  ],
  patterns: [
    { name: 'Parity of a count', text: 'A number has an even number of digits when its digit count is divisible by two.' },
    { name: 'One pass', text: 'Each number is checked once.' },
    { name: 'Repeated division', text: 'Dividing by ten removes one digit each time, so the loop runs once per digit.' },
  ],
};
