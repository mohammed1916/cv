// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template keeps a running prefix and derives the suffix from the total, so each position is read once.
import { python } from './algorithm';

const SIMILAR = [
  { number: 724, title: 'Find Pivot Index', relation: 'variation_of', pattern: 'left and right sums compared at each index, with the total used for the right side' },
  { number: 238, title: 'Product of Array Except Self', relation: 'similar_to', pattern: 'a prefix value combined with a suffix value at each position' },
  { number: 1480, title: 'Running Sum of 1d Array', relation: 'similar_to', pattern: 'a running total carried from left to right' },
];

export const template = {
  category: 'Prefix Sums',
  pattern: 'Running left sum, total minus left for the right',
  templateName: 'running-left-total-right',
  title: 'Left and right sum differences',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Products instead of sums', text: 'Replace the running total with a running product; the derivation of the right side becomes a division or a second pass.' },
    { name: 'Different distance', text: 'Measure the difference per index with another function of the two sides.' },
    { name: 'Return value', text: 'Return the index with the smallest difference.' },
  ],
  patterns: [
    { name: 'Total minus left minus self', text: 'The right sum is the total with the left sum and the current value removed, so no second pass is needed.' },
    { name: 'Move one step at a time', text: 'Each index updates the left sum once, so the pass is linear.' },
    { name: 'Absolute value at the end', text: 'The sign of each difference does not matter, so the absolute value is taken at each step.' },
  ],
};
