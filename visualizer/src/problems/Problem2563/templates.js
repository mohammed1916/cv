// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'two pointers on a sorted array' },
  { number: 1099, title: 'Two Sum Less Than K', relation: 'similar_to', pattern: 'count or find pairs under a bound after sorting' },
  { number: 15, title: '3Sum', relation: 'general_pattern', pattern: 'sorted array with moving pointers' },
];

export const template = {
  category: 'Math',
  pattern: 'Sort and two pointers',
  templateName: 'problem2563-main',
  title: 'Count the Number of Fair Pairs',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'At most upper only', text: 'Counting pairs up to an upper bound alone is one pointer pass.' },
    { name: 'Distinct values', text: 'If pairs must be distinct values, count duplicates separately.' },
  ],
  patterns: [
    { name: 'Count under a bound', text: 'Count pairs with sum at most upper by moving two pointers inward.' },
    { name: 'Subtract the lower', text: 'Subtract pairs with sum below the lower bound to keep the range.' },
  ],
};
