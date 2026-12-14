// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a grid DP that keeps two values per cell, the best and the worst, because a sign flip swaps them.
import { python } from './algorithm';

const SIMILAR = [
  { number: 64, title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'each cell takes its best value from the cell above or to the left' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'the same grid order, with counts combined in place of values' },
  { number: 1567, title: 'Maximum Length of Subarray With Positive Product', relation: 'variation_of', pattern: 'a sign-aware pair of running values, the same reason to track both extremes' },
];

export const template = {
  category: 'Grid DP',
  pattern: 'Track best and worst, sign flips swap them',
  templateName: 'grid-max-min-product',
  title: 'Best product along a grid path',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Minimum product', text: 'Swap which extreme is kept as the answer; the two-value update stays.' },
    { name: 'Path sum instead', text: 'Replace multiplication with addition; the two values are then just the best and worst sum.' },
    { name: 'Return value', text: 'Return the path itself, by recording which neighbour each best value came from.' },
  ],
  patterns: [
    { name: 'Two values per cell', text: 'A negative factor turns the worst value into the best, so both must be carried forward.' },
    { name: 'Max of four candidates', text: 'Each cell tries both neighbours with both values, and keeps the largest and smallest results.' },
    { name: 'Check the sign at the end', text: 'The answer is the best value at the last cell, rejected when it is negative.' },
  ],
};
