// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Offline queries by decreasing size.
import { python } from './algorithm';

export const template = {
  category: 'Sorting',
  pattern: 'Offline queries by decreasing size',
  templateName: 'closest-room',
  title: 'Closest Room',
  similarProblems: [
    { number: 1851, title: 'Minimum Interval to Include Each Query', relation: 'similar_to', pattern: 'sort queries and add items as they qualify' },
    { number: 2070, title: 'Most Beautiful Item for Each Query', relation: 'similar_to', pattern: 'sort queries offline and binary search results' },
    { number: 981, title: 'Time Based Key-Value Store', relation: 'general_pattern', pattern: 'binary search in a sorted list' },
  ],
  code: python,
  commonChanges: [
    { name: 'Closest by size', text: 'Use the size as the key and ids as the value.' },
    { name: 'Online version', text: 'Use a segment tree over sizes to answer queries in any order.' },
    { name: 'Ties on distance', text: 'Break ties by smaller id.' },
  ],
  patterns: [
    { name: 'Sort queries by size descending', text: 'Rooms are added only when they meet the minimum size.' },
    { name: 'Sorted id set', text: 'Use binary search on the ids that are available.' },
    { name: 'Closest id', text: 'Compare the left and right neighbours of the query id.' },
  ],
};
