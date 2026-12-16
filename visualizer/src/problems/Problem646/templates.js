// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Sort by end then take.
import { python } from './algorithm';

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sorts by an end and keeps what fits' },
  { number: 452, title: 'Minimum Number of Arrows to Burst Balloons', relation: 'similar_to', pattern: 'uses the same sort by end and one sweep' },
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'builds the longest ordered chain' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Sort by end then take',
  templateName: 'sort-by-end-greedy',
  title: 'Maximum Length of Pair Chain',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'DP version', text: 'Sort by start and use a longest-chain table for the same answer.' },
    { name: 'Touching allowed', text: 'Use a non-strict comparison if touching pairs may join.' },
  ],
  patterns: [
    { name: 'Earliest end first', text: 'Taking the pair that ends soonest leaves the most room.' },
    { name: 'One sweep', text: 'After sorting, a single pass keeps the last taken end.' },
  ],
};
