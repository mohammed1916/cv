// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a binary search on a sorted list where the condition changes once from false to true.
import { python } from './algorithm';

const SIMILAR = [
  { number: 274, title: 'H-Index', relation: 'variation_of', pattern: 'the same score rule, on unsorted counts' },
  { number: 34, title: 'Find First and Last Position of Element in Sorted Array', relation: 'similar_to', pattern: 'binary search for the first index where a condition holds' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'binary search for the first index that meets a bound' },
];

export const template = {
  category: 'Binary search',
  pattern: 'Binary search on a sorted count',
  templateName: 'binary-search-h-index',
  title: 'H-Index II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Unsorted input', text: 'Sort first, or use counting, when the list is not already in order.' },
    { name: 'Count at least', text: 'Return the number of values that meet a threshold instead of the index.' },
    { name: 'Upper bound', text: 'Search for the first index with a value at least the index distance, rather than an exact match.' },
  ],
  patterns: [
    { name: 'Monotone test', text: 'Each citation count is sorted, so the test becomes false then true and binary search applies.' },
    { name: 'Index gives the answer', text: 'The number of papers with at least the index value is the list length minus the found index.' },
    { name: 'Stop at the boundary', text: 'The loop narrows to the first index where the test holds.' },
  ],
};
