// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 878, title: 'Nth Magical Number', relation: 'similar_to', pattern: 'search on the answer' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'search on the answer' },
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'search on the answer' },
];

export const template = {
  category: 'Binary Search',
  pattern: 'Search on the answer',
  templateName: 'binary-search-answer',
  title: 'Ugly Number III',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Count function', text: 'Replace the counting function.' },
    { name: 'Bounds', text: 'Choose a safe upper bound.' },
  ],
  patterns: [
    { name: 'Monotone predicate', text: 'The check changes once from false to true.' },
    { name: 'Inclusion exclusion', text: 'Subtract overlaps using lcm.' },
  ],
};
