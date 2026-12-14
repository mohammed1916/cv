// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template finds the digit sum of each number by repeated division by ten, then takes the difference of the two totals.
import { python } from './algorithm';

const SIMILAR = [
  { number: 258, title: 'Add Digits', relation: 'similar_to', pattern: 'repeated division to read digits' },
  { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'digit reading by division' },
  { number: 1342, title: 'Number of Steps to Reduce a Number to Zero', relation: 'similar_to', pattern: 'repeated division of a number' },
];

export const template = {
  category: 'Digits',
  pattern: 'Digit sum by repeated division',
  templateName: 'digit-sum-division',
  title: 'Difference between element sum and digit sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Product of digits', text: 'Multiply the digits instead.' },
    { name: 'Other base', text: 'Divide by the base instead of ten.' },
    { name: 'Absolute', text: 'Keep the absolute difference.' },
  ],
  patterns: [
    { name: 'Digits by division', text: 'Dividing by ten peels off one digit.' },
    { name: 'Two totals', text: 'The answer compares two running totals.' },
    { name: 'One pass', text: 'Each number is read once.' },
  ],
};
