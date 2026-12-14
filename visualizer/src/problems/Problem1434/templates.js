// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a bitmask over the people already served: each item is offered once, in order, and a mask counts the ways to reach it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 847, title: 'Shortest Path Visiting All Nodes', relation: 'similar_to', pattern: 'the state is a bitmask of the nodes visited so far, and each step sets one more bit' },
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'a bitmask records which items are already placed, so each item is used at most once' },
  { number: 943, title: 'Find the Shortest Superstring', relation: 'variation_of', pattern: 'a bitmask of used words, with a DP over the last word added' },
];

export const template = {
  category: 'Bitmask DP',
  pattern: 'Bitmask over the people already served',
  templateName: 'bitmask-assignment',
  title: 'Count assignments with a bitmask',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Larger group', text: 'Grow the mask size with the group. The table has 2^n rows, so the limit on n sets the cost.' },
    { name: 'Capacity per item', text: 'When an item can serve several people, store a count per mask instead of a single 0 or 1.' },
    { name: 'Return value', text: 'Return the count for the full mask, or the best value over all masks; the loop over items stays the same.' },
  ],
  patterns: [
    { name: 'Mask marks what is used', text: 'Bit i of the mask says person i is already served, so the same person cannot be given two items.' },
    { name: 'One item per pass', text: 'Each item is processed once, and its transitions copy the previous row, so no item is counted twice.' },
    { name: 'Full mask is the answer', text: 'When every bit is set, the table entry at the full mask is the number of complete assignments.' },
  ],
};
