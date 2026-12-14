// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template flattens each search tree in order, so both lists are sorted, then walks two pointers toward the target.
import { python } from './algorithm';

const SIMILAR = [
  { number: 653, title: 'Two Sum IV - Input is a BST', relation: 'variation_of', pattern: 'the same two pointers, over one in-order list from one tree' },
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'two pointers move toward the target on a sorted array' },
  { number: 170, title: 'Two Sum III - Data structure design', relation: 'similar_to', pattern: 'a set of values checked for a complement, the same question asked over time' },
];

export const template = {
  category: 'Two Pointers',
  pattern: 'Flatten sorted, then two pointers',
  templateName: 'two-pointer-sorted-lists',
  title: 'Find a pair across two sorted lists',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Difference instead of sum', text: 'Move the pointers by the comparison of the difference; the sorted walk stays.' },
    { name: 'Count all pairs', text: 'Count matches instead of stopping at the first one, moving both pointers past equal sums.' },
    { name: 'Return value', text: 'Return the pair of values, or the nodes of the pair.' },
  ],
  patterns: [
    { name: 'Sorted order makes steps safe', text: 'Moving the small pointer up is safe only because every value above it is larger, so no pair is skipped.' },
    { name: 'Two lists, one walk', text: 'Each tree is flattened once, and the pointers never cross back.' },
    { name: 'Stop at the first match', text: 'Once one pair sums to the target, the answer is yes, so the search ends.' },
  ],
};
