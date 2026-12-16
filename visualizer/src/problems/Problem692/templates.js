// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Count then sort with ties.
import { python } from './algorithm';

const SIMILAR = [
  { number: 347, title: 'Top K Frequent Elements', relation: 'variation_of', pattern: 'the same idea without the tie rule' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'selects the top values with a heap or sort' },
  { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'sorts items by how often they appear' },
];

export const template = {
  category: 'Sorting',
  pattern: 'Count then sort with ties',
  templateName: 'count-sort-ties',
  title: 'Top K Frequent Words',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Heap of size k', text: 'Keep a heap of size k for large inputs.' },
    { name: 'Reverse ties', text: 'Flip the tie rule to order ties in reverse.' },
  ],
  patterns: [
    { name: 'Count first', text: 'A map from word to count is built in one pass.' },
    { name: 'Two sort keys', text: 'Sort by count descending, then by the word itself.' },
  ],
};
