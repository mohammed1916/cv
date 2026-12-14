// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the next-permutation rule on the digits: find the pivot, swap, and sort the suffix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 31, title: 'Next Permutation', relation: 'variation_of', pattern: 'the same pivot and swap rule on a digit list' },
  { number: 496, title: 'Next Greater Element I', relation: 'similar_to', pattern: 'a search for the next larger value' },
  { number: 738, title: 'Monotone Increasing Digits', relation: 'similar_to', pattern: 'digit scanning from the right with a boundary' },
];

export const template = {
  category: 'Two pointers',
  pattern: 'Next permutation of digits',
  templateName: 'next-permutation-digits',
  title: 'Next greater element III',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Reverse the suffix', text: 'The suffix after the pivot is sorted in ascending order after the swap.' },
    { name: 'Check overflow', text: 'The result must fit in a 32-bit integer, so a larger value returns -1.' },
    { name: 'Other base', text: 'Use the same pivot rule with the base digit set.' },
  ],
  patterns: [
    { name: 'Find the pivot', text: 'The pivot is the rightmost digit smaller than a digit to its right.' },
    { name: 'Swap with the next larger', text: 'Swap the pivot with the smallest larger digit to its right.' },
    { name: 'Sort the suffix', text: 'Sorting the suffix gives the smallest arrangement after the change.' },
  ],
};
