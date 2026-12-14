// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a double loop over index pairs with a divisibility check on the product of the indices.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1512, title: 'Number of Good Pairs', relation: 'similar_to', pattern: 'counting pairs of equal values' },
  { number: 219, title: 'Contains Duplicate II', relation: 'similar_to', pattern: 'a map of positions by value' },
  { number: 532, title: 'K-diff Pairs in an Array', relation: 'similar_to', pattern: 'pair counts by a value rule' },
];

export const template = {
  category: 'Hash table',
  pattern: 'Group by value and count pairs',
  templateName: 'pair-count-by-value',
  title: 'Count equal and divisible pairs in an array',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other divisor', text: 'Change the divisor rule for pairs.' },
    { name: 'Count per value', text: 'Group indices by value first.' },
    { name: 'Triples', text: 'Count triples by extending the same grouping.' },
  ],
  patterns: [
    { name: 'Check each pair once', text: 'Each pair of positions is considered once with the smaller index first.' },
    { name: 'Product divisible', text: 'A pair counts when the product of the indices is divisible by k.' },
    { name: 'Small input', text: 'The brute force double loop is fine for short arrays.' },
  ],
};
