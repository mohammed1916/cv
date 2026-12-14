// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the array, walks the gaps between values, and takes the smallest unused positive numbers in each gap.
import { python } from './algorithm';

const SIMILAR = [
  { number: 41, title: 'First Missing Positive', relation: 'similar_to', pattern: 'finds the smallest value that does not appear' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'finds the values missing from a range' },
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'walks runs of consecutive values' },
];

export const template = {
  category: 'Sorting and gaps',
  pattern: 'Sort, then fill the gaps',
  templateName: 'sorted-gaps-fill',
  title: 'Find the k-th missing positive',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Smaller start', text: 'Start the count from zero instead of one.' },
    { name: 'Different k', text: 'Change the number of values to append.' },
    { name: 'Return the values', text: 'List the appended values.' },
  ],
  patterns: [
    { name: 'Gaps hold the answer', text: 'Missing values lie in the gaps between sorted values.' },
    { name: 'Take the smallest', text: 'Each gap supplies its smallest unused values first.' },
    { name: 'Sort once', text: 'One sort is enough for the scan.' },
  ],
};
