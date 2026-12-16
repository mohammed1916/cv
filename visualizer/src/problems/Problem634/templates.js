// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Recurrence on previous two values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'a recurrence that reads the previous two values' },
  { number: 96, title: 'Unique Binary Search Trees', relation: 'similar_to', pattern: 'a counting recurrence over smaller sizes' },
  { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'a two-term recurrence' },
];

export const template = {
  category: 'DP',
  pattern: 'Recurrence on previous two values',
  templateName: 'derangement-recurrence',
  title: 'Find the Derangement of An Array',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Rolling values', text: 'Keep only the last two values to use constant space.' },
    { name: 'Other modulus', text: 'Change the modulus without changing the recurrence.' },
  ],
  patterns: [
    { name: 'Place item i', text: 'Item i can go to any of i - 1 other places, which gives the factor.' },
    { name: 'Two cases', text: 'The chosen partner either swaps with it or not, giving the two smaller terms.' },
  ],
};
