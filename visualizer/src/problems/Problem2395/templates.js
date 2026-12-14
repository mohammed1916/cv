// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template stores the sums of earlier adjacent pairs in a set, and reports a repeat when a new pair sum is already there.
import { python } from './algorithm';

const SIMILAR = [
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a set of seen values' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a set of earlier values' },
  { number: 442, title: 'Find All Duplicates in an Array', relation: 'similar_to', pattern: 'detects repeats with a seen structure' },
];

export const template = {
  category: 'Hashing',
  pattern: 'Set of pair sums',
  templateName: 'set-of-pair-sums',
  title: 'Find subarrays with equal sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Triples', text: 'Store the sums of triples instead.' },
    { name: 'Count pairs', text: 'Count the repeats with a map.' },
    { name: 'Return indices', text: 'Store the pair index with each sum.' },
  ],
  patterns: [
    { name: 'Repeat means match', text: 'A sum seen before is a match.' },
    { name: 'Set lookup', text: 'Membership is checked in one step.' },
    { name: 'One pass', text: 'Each pair is visited once.' },
  ],
};
