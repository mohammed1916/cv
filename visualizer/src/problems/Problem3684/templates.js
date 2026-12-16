// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Sort then take distinct',
  templateName: 'problem3684-main',
  title: 'Maximize Sum of At Most K Distinct Elements',
  similarProblems: [
    { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'order values by size and take from the top' },
    { number: 2099, title: 'Find Subsequence of Length K With the Largest Sum', relation: 'similar_to', pattern: 'pick the k largest values' },
    { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'select the top k after grouping' },
  ],
  code: python,
  commonChanges: [
    { name: 'Negative values', text: 'If values can be negative, stop taking once the next value is not positive.' },
    { name: 'Exactly k', text: 'If exactly k must be chosen, fewer distinct values than k becomes a failure case.' },
  ],
  patterns: [
    { name: 'Deduplicate first', text: 'Distinct means each value counts once, so remove repeats before sorting.' },
    { name: 'Edge case', text: 'If fewer than k distinct values exist, take all of them.' },
  ],
};
