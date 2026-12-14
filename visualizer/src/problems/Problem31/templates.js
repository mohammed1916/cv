// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the pivot-successor-reverse rewrite: find the rightmost ascent, swap it with the next larger value, then reverse the tail.
import { python } from './algorithm';

const SIMILAR = [
  { number: 556, title: 'Next Greater Element III', relation: 'similar_to', pattern: 'the same pivot and successor rule applied to the digits of a number' },
  { number: 60, title: 'Permutation Sequence', relation: 'variation_of', pattern: 'walks the permutations in dictionary order, using the same ordering idea' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'enumerates arrangements of the same values, so the ordering this template produces is one of its outputs' },
];

export const template = {
  category: 'Array rearrangement',
  pattern: 'Pivot, successor, reverse',
  templateName: 'next-arrangement-pivot-reverse',
  title: 'Next permutation',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Previous arrangement', text: 'Find the rightmost descent, swap with the largest smaller value to its right, then reverse the tail; the rest of the template is unchanged.' },
    { name: 'Duplicates', text: 'When values repeat, choose the successor among equal values carefully so the same arrangement is not produced twice.' },
    { name: 'Wrap-around', text: 'When no ascent exists, the arrangement is the largest one; reversing the whole list gives the smallest, which is the required wrap.' },
  ],
  patterns: [
    { name: 'Scan from the right', text: 'The suffix that is already descending cannot be changed to produce a larger arrangement, so the pivot is the first place to change.' },
    { name: 'Smallest change', text: 'Swapping with the smallest larger value and then sorting the tail makes the smallest increase in order.' },
    { name: 'In place', text: 'Only the pivot, its successor and the tail move, so the extra space is constant.' },
  ],
};
