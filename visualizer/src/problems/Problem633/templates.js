// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Opposite pointers over squares.
import { python } from './algorithm';

const SIMILAR = [
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'moves two pointers on a sorted sequence' },
  { number: 367, title: 'Valid Perfect Square', relation: 'similar_to', pattern: 'tests whether a number is a perfect square' },
  { number: 69, title: 'Sqrt(x)', relation: 'similar_to', pattern: 'works with the integer root of a number' },
];

export const template = {
  category: 'Two pointers',
  pattern: 'Opposite pointers over squares',
  templateName: 'two-pointers-squares',
  title: 'Sum of Square Numbers',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Hash set', text: 'Store squares in a set and look up the partner.' },
    { name: 'Count ways', text: 'Count the pairs instead of stopping at the first.' },
  ],
  patterns: [
    { name: 'Sorted squares', text: 'The squares from zero upward form a sorted list.' },
    { name: 'Move by the sum', text: 'A sum too big moves the right pointer; too small moves the left.' },
  ],
};
