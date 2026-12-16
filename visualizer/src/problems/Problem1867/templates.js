// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Per-order maximum above a global average.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Per-order maximum above a global average',
  templateName: 'orders-with-maximum-quantity-above-average',
  title: 'Orders With Maximum Quantity Above Average',
  similarProblems: [
    { number: 184, title: 'Department Highest Salary', relation: 'general_pattern', pattern: 'compare a row with a group maximum' },
    { number: 1341, title: 'Movie Rating', relation: 'general_pattern', pattern: 'several group aggregates in one query' },
  ],
  code: python,
  commonChanges: [
    { name: 'Mean of maxima', text: 'Replace the highest average by the average of all orders.' },
    { name: 'Per-product average', text: 'Group by product before comparing.' },
    { name: 'Greater or equal', text: 'Use at-least instead of strictly greater.' },
  ],
  patterns: [
    { name: 'Two aggregates', text: 'Compute the maximum per order and the average per order.' },
    { name: 'Global comparison', text: 'Compare an order maximum to the single highest average.' },
    { name: 'Subquery', text: 'A subquery produces the one number to compare with.' },
  ],
};
