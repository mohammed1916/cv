// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the best few distinct values in a fixed set of slots, shifting them down when a new value beats one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'keeps only the top values that the rank needs' },
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'a fixed-size set of the largest values, updated as each value arrives' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'keeps a small ranked set instead of sorting everything' },
];

export const template = {
  category: 'Sorting and scanning',
  pattern: 'Track the top distinct values',
  templateName: 'top-k-distinct-slots',
  title: 'Third maximum number',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other rank', text: 'Keep k slots instead of three, and shift the same way for any rank.' },
    { name: 'Repeated values', text: 'Allow repeats by dropping the distinct check, which changes the answer to the third largest entry.' },
    { name: 'Smallest rank', text: 'Reverse the comparison to track the smallest values instead of the largest.' },
  ],
  patterns: [
    { name: 'Fixed slots', text: 'Three slots are enough because only the top three distinct values can be the answer.' },
    { name: 'Distinct check', text: 'A value already in a slot is skipped, so equal values cannot fill two ranks.' },
    { name: 'Constant space', text: 'The slots do not grow with the input, so extra space is constant.' },
  ],
};
