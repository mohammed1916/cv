// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Count products, look up squares.
import { python } from './algorithm';

export const template = {
  category: 'Hash Map',
  pattern: 'Count products, look up squares',
  templateName: 'number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers',
  title: 'Number of Ways Where Square of Number Is Equal to Product of Two Numbers',
  similarProblems: [
    { number: 454, title: '4Sum II', relation: 'similar_to', pattern: 'count combined pair values in a hash map' },
    { number: 923, title: '3Sum With Multiplicity', relation: 'general_pattern', pattern: 'count combinations with a frequency table' },
    { number: 1711, title: 'Count Good Meals', relation: 'general_pattern', pattern: 'frequency map and a lookup for each partner value' },
  ],
  code: python,
  commonChanges: [
    { name: 'Both directions', text: 'Run the count twice, once with each array as the source of squares.' },
    { name: 'Three-way product', text: 'Use a table of pair products against a single value for each square.' },
    { name: 'Overflow', text: 'Squares can be large, so keep integer arithmetic without floats.' },
  ],
  patterns: [
    { name: 'Product table', text: 'Store every pair product of one array with its count.' },
    { name: 'Lookup the square', text: 'For each value in the other array, add the count stored for its square.' },
    { name: 'Two orders', text: 'The pair of the other array is also checked, so both cases are covered.' },
  ],
};
