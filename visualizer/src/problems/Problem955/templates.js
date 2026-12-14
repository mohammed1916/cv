// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps each column that is safe to keep, and removes a column only when it breaks the order of a pair of rows that is not yet separated.
import { python } from './algorithm';

const SIMILAR = [
  { number: 944, title: 'Delete Columns to Make Sorted', relation: 'variation_of', pattern: 'the same column check, with every column required to be sorted' },
  { number: 1330, title: 'Reverse Subarray To Maximize Array Value', relation: 'similar_to', pattern: 'a greedy choice over pairs that depends on which pairs are already decided' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'a sorted pass that keeps track of what is already settled' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Keep columns that keep order',
  templateName: 'greedy-keep-safe-columns',
  title: 'Delete columns to make sorted II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Every column sorted', text: 'Remove a column whenever it is out of order anywhere, which is the simpler column check.' },
    { name: 'Lexicographic tie-break', text: 'Keep the rows that are already separated fixed; the rule is the same.' },
    { name: 'Other alphabet', text: 'The comparison works for any ordered alphabet, so only the values change.' },
  ],
  patterns: [
    { name: 'Separated pairs stop checking', text: 'Once two rows differ in a kept column, later columns cannot break their order.' },
    { name: 'Greedy keeps the most', text: 'Keeping every column that does not break an unseparated pair gives the most columns.' },
    { name: 'One pass per column', text: 'Each column is checked once against the pairs still unseparated.' },
  ],
};
