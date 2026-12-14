// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template uses a closed form: the sum of an arithmetic series gives the multiples directly, with no loop over the range.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1281, title: 'Subtract the Product and Sum of Digits of an Integer', relation: 'similar_to', pattern: 'a direct formula over the digits, with no search needed' },
  { number: 1523, title: 'Count Odd Numbers in an Interval Range', relation: 'similar_to', pattern: 'a count over an interval, computed from its endpoints' },
  { number: 2180, title: 'Count Integers With Even Digit Sum', relation: 'variation_of', pattern: 'a count over a range, answered by summing the parts that match' },
];

export const template = {
  category: 'Arithmetic Series',
  pattern: 'Total minus twice the multiples',
  templateName: 'closed-form-series-split',
  title: 'Divisible and non-divisible sums',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different divisor test', text: 'Change the test that selects the multiples; the closed form changes only if the selected set is no longer an arithmetic series.' },
    { name: 'Range not starting at one', text: 'Use the sum of an arithmetic series from a first term, with the count adjusted to match.' },
    { name: 'Return value', text: 'Return both sums, or their ratio.' },
  ],
  patterns: [
    { name: 'Total minus twice', text: 'Subtracting the divisible sum twice from the total gives the non-divisible minus the divisible sum.' },
    { name: 'Multiples form a series', text: 'The multiples of m up to n are m times one, two, and so on, an arithmetic series with a known sum.' },
    { name: 'Integer division counts terms', text: 'The number of multiples is n divided by m, rounded down.' },
  ],
};
