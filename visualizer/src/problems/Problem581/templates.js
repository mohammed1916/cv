// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Two passes with running extremes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 75, title: 'Sort Colors', relation: 'similar_to', pattern: 'orders an array with simple scans' },
  { number: 1574, title: 'Shortest Subarray to be Removed to Make Array Sorted', relation: 'similar_to', pattern: 'finds the sorted prefix and suffix around a middle part' },
  { number: 768, title: 'Max Chunks To Make Sorted II', relation: 'similar_to', pattern: 'compares prefix maximums with suffix minimums' },
];

export const template = {
  category: 'Array',
  pattern: 'Two passes with running extremes',
  templateName: 'two-pass-running-extremes',
  title: 'Shortest Unsorted Continuous Subarray',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sorted copy', text: 'Compare with a sorted copy to find the first and last mismatch.' },
    { name: 'Descending order', text: 'Flip the comparisons to work for descending order.' },
  ],
  patterns: [
    { name: 'Running maximum', text: 'A value below the running maximum from the left sits too far left.' },
    { name: 'Running minimum', text: 'A value above the running minimum from the right sits too far right.' },
  ],
};
