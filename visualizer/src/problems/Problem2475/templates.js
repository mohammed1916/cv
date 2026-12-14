// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts each value, then combines the counts of three different values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'counts each value' },
  { number: 1365, title: 'How Many Numbers Are Smaller Than the Current Number', relation: 'similar_to', pattern: 'uses counts of values' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'counts values into a map' },
];

export const template = {
  category: 'Counting',
  pattern: 'Counts per value, combine',
  templateName: 'value-counts-combine',
  title: 'Count triplets with distinct values',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Four values', text: 'Combine four counts instead.' },
    { name: 'Equal values', text: 'Combine the counts of equal values.' },
    { name: 'Ordered', text: 'Count with the index order.' },
  ],
  patterns: [
    { name: 'Counts first', text: 'Each value is counted once.' },
    { name: 'Combine distinct', text: 'Three distinct values give a product of their counts.' },
    { name: 'Few values', text: 'The number of distinct values is small.' },
  ],
};
