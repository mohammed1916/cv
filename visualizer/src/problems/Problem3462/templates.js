// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Top values per row',
  templateName: 'approach-top-values-per-row',
  title: 'Maximum Sum With at Most K Elements',
  similarProblems: [
    { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'keep the largest values' },
    { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'maintain the top values with a heap' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'No row limit', text: 'Without row limits, one sort of all values gives the answer.' },
    { name: 'Smallest values', text: 'To take the smallest values, sort ascending.' },
    { name: 'Heap merge', text: 'A heap of row candidates avoids sorting all values.' },
  ],
  patterns: [],
};
