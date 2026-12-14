// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template groups distinct values by a count of set bits, then counts the pairs of groups whose counts reach the target.
import { python } from './algorithm';

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'a count of set bits per value is the key used for everything after' },
  { number: 338, title: 'Counting Bits', relation: 'similar_to', pattern: 'bit counts for many values, computed once per number' },
];

export const template = {
  category: 'Bit Counting',
  pattern: 'Group by bit count, count pairs of groups',
  templateName: 'bit-count-tally-pairs',
  title: 'Count pairs by combined bit count',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different threshold', text: 'Change the target sum; the tally and the pair count stay the same.' },
    { name: 'Ordered or unordered', text: 'Count unordered pairs by halving the diagonal, or keep ordered pairs as this problem does.' },
    { name: 'Return value', text: 'Return the list of pairs instead of the count.' },
  ],
  patterns: [
    { name: 'Distinct values only', text: 'Duplicates add nothing new to the bit counts, so they are removed first.' },
    { name: 'Tally, then combine', text: 'The tally has at most 32 bins, so the pair count is a double loop over bins, not over values.' },
    { name: 'Identity of OR and AND', text: 'The OR and AND bit counts add up to the sum of the two bit counts, which makes the test a sum.' },
  ],
};
