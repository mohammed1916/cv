// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template binary-searches the answer: a time is tested by counting how much work fits in it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search on a speed, with a feasibility test that counts hours' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on a capacity, with a greedy test of how many days it needs' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'variation_of', pattern: 'binary search on the largest sum, tested by counting the pieces it needs' },
];

export const template = {
  category: 'Binary Search on Answer',
  pattern: 'Search the time, test feasibility by counting',
  templateName: 'binary-search-time-feasible',
  title: 'Least time for all repairs',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different work formula', text: 'Change how much work fits in a time; the search bounds and the monotone test stay.' },
    { name: 'Largest instead of smallest', text: 'Flip the search so it finds the largest value that is still feasible.' },
    { name: 'Return value', text: 'Return the schedule that achieves the time.' },
  ],
  patterns: [
    { name: 'Feasibility is monotone', text: 'More time never does less work, so feasible times form a range that binary search can cut.' },
    { name: 'Test by counting', text: 'The test counts the cars one mechanic repairs in a time, which needs only the rank and the time.' },
    { name: 'Bounds from the best mechanic', text: 'The upper bound comes from the best mechanic repairing every car alone, which bounds the answer.' },
  ],
};
