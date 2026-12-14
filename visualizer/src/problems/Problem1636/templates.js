// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a count of each value followed by a sort with a composite key.
import { python } from './algorithm';

const SIMILAR = [
  { number: 451, title: 'Sort Characters by Frequency', relation: 'similar_to', pattern: 'counts used as a sort key' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'counts per value and a ranking' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'a ranking over values' },
];

export const template = {
  category: 'Sorting',
  pattern: 'Sort by a frequency key',
  templateName: 'frequency-key-sort',
  title: 'Sort array by increasing frequency',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Descending frequency', text: 'Sort by frequency in descending order.' },
    { name: 'Other tie rule', text: 'Change the tie rule for equal frequencies.' },
    { name: 'Stream input', text: 'Count while reading the input stream.' },
  ],
  patterns: [
    { name: 'Count first', text: 'A map gives each value its frequency.' },
    { name: 'Composite key', text: 'Sort by frequency, then by value for ties.' },
    { name: 'Stable sort', text: 'The sort keeps a fixed order for equal keys.' },
  ],
};
