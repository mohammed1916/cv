// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template fixes two bounds, collapses the band into a one-dimensional array, and counts subarrays that hit a target with prefix sums.
import { python } from './algorithm';

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'variation_of', pattern: 'the one-dimensional core: count earlier prefix sums that equal the running sum minus the target' },
  { number: 304, title: 'Range Sum Query 2D - Immutable', relation: 'similar_to', pattern: 'two-dimensional prefix sums turn any rectangle into four lookups' },
  { number: 437, title: 'Path Sum III', relation: 'similar_to', pattern: 'prefix sums along a root path, counted with a map as the walk goes down' },
];

export const template = {
  category: 'Prefix Sums',
  pattern: 'Fix a band, collapse, count prefix matches',
  templateName: 'band-collapse-prefix-count',
  title: 'Count submatrices with a target sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Target not fixed', text: 'Count the most frequent sums, or the largest sum at most k, with a sorted structure in place of the map.' },
    { name: 'Three dimensions', text: 'Fix two bounds and collapse the third, so the cost grows by one more loop.' },
    { name: 'Return value', text: 'Return the submatrices themselves, which requires storing the start index with each prefix.' },
  ],
  patterns: [
    { name: 'Fix a pair, reduce to one', text: 'Fixing the top and bottom rows turns the grid into a row of column sums, a problem already solved.' },
    { name: 'Prefix counts a range', text: 'Two prefixes that differ by the target mark a subarray, so counting pairs counts subarrays.' },
    { name: 'Reset per band', text: 'The map is rebuilt for each band, because prefixes only mean something inside one band.' },
  ],
};
