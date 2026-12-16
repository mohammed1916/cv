// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Search the window start.
import { python } from './algorithm';

const SIMILAR = [
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'the basic halving search' },
  { number: 34, title: 'Find First and Last Position of Element in Sorted Array', relation: 'similar_to', pattern: 'searches a sorted list for a boundary' },
  { number: 162, title: 'Find Peak Element', relation: 'similar_to', pattern: 'compares neighbours to pick the side to keep' },
];

export const template = {
  category: 'Binary search',
  pattern: 'Search the window start',
  templateName: 'binary-search-window-start',
  title: 'Find K Closest Elements',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Two pointers', text: 'Shrink from both ends until k values remain.' },
    { name: 'Heap version', text: 'Use a heap of distances for an unsorted list.' },
  ],
  patterns: [
    { name: 'Window of k', text: 'The answer is always k neighbours in a row.' },
    { name: 'Compare the edges', text: 'Compare the distance to the left value with the value past the right end.' },
  ],
};
