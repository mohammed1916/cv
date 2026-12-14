// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix sum: keep the running total to the left of the current index and derive the right-hand total from the overall sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1991, title: 'Find the Middle Index in Array', relation: 'variation_of', pattern: 'the same balance test, returning the first index' },
  { number: 238, title: 'Product of Array Except Self', relation: 'similar_to', pattern: 'prefix results from the left and right, combined at each index' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'compare prefix sums at a fixed distance' },
];

export const template = {
  category: 'Prefix Sum',
  pattern: 'Left sum versus right sum',
  templateName: 'prefix-sum-split',
  title: 'Find pivot index',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Right total first', text: 'Start with the full sum on the right and subtract each value as the left total grows; the result is the same.' },
    { name: 'Several pivots', text: 'Keep scanning and collect each index where the balance test holds, instead of stopping at the first.' },
    { name: 'Negative values', text: 'Nothing changes: the test is an equality of two sums, so the sign of each value does not matter.' },
  ],
  patterns: [
    { name: 'Total minus left', text: 'The right sum is the total minus the left sum minus the current value.' },
    { name: 'One pass', text: 'A single running total answers every index in order.' },
    { name: 'Equality test', text: 'The pivot exists exactly when left equals total minus left minus the current value.' },
  ],
};
