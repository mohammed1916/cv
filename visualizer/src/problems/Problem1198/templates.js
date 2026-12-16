// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 350, title: 'Intersection of Two Arrays II', relation: 'similar_to', pattern: 'pointer per row' },
  { number: 378, title: 'Kth Smallest Element in a Sorted Matrix', relation: 'similar_to', pattern: 'pointer per row' },
  { number: 21, title: 'Merge Two Sorted Lists', relation: 'similar_to', pattern: 'pointer per row' },
];

export const template = {
  category: 'Two Pointers',
  pattern: 'Pointer per row',
  templateName: 'pointer-per-row',
  title: 'Find Smallest Common Element in All Rows',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Rows', text: 'Generalise from three arrays to k rows.' },
    { name: 'Search', text: 'Use binary search per row instead of pointers.' },
  ],
  patterns: [
    { name: 'Advance smallest', text: 'Move whichever pointer is behind.' },
    { name: 'Counting alternative', text: 'Count values across rows and stop at the row count.' },
  ],
};
