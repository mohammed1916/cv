// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is symmetric construction: pair each positive value with its negative, and use zero for an odd count, so the sum is zero by design.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a pair that sums to a target' },
  { number: 66, title: 'Plus One', relation: 'similar_to', pattern: 'build an answer digit by digit from a rule' },
  { number: 448, title: 'Find All Numbers Disappeared in an Array', relation: 'similar_to', pattern: 'placing values to match a required set' },
];

export const template = {
  category: 'Math',
  pattern: 'Symmetric construction',
  templateName: 'symmetric-construction',
  title: 'Find N unique integers sum up to zero',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Odd n', text: 'Add zero as the extra value, since it is its own negation and stays unique.' },
    { name: 'Other sums', text: 'Shift every value by the same constant so the sum changes but values stay distinct.' },
    { name: 'Return the list', text: 'Build the list in order from one to n/2, then append the negatives.' },
  ],
  patterns: [
    { name: 'Pairs cancel', text: 'A value and its negative sum to zero, so pairs build the total for free.' },
    { name: 'Zero for odd', text: 'A single zero fills the odd slot without repeating a value.' },
    { name: 'Distinct by construction', text: 'Positives and negatives never collide, so the values are unique.' },
  ],
};
