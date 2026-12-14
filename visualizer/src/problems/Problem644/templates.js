// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template binary searches the answer: guess an average, subtract it from every value, and ask whether a long enough subarray has a non-negative sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 643, title: 'Maximum Average Subarray I', relation: 'variation_of', pattern: 'the same average idea with a fixed window length' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'binary search the answer and check it with a greedy pass' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search a capacity and test it with a greedy scan' },
];

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on the answer',
  templateName: 'binary-search-on-answer',
  title: 'Maximum average subarray with a minimum length',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Fixed length', text: 'Drop the search and slide a window of one length; the sum comparison replaces the feasibility check.' },
    { name: 'Integer answers', text: 'Search over integers instead of reals, and stop when the low and high bounds meet.' },
    { name: 'Precision', text: 'Stop after a fixed number of rounds rather than a tolerance when the answer is a real number.' },
  ],
  patterns: [
    { name: 'Monotone check', text: 'If an average is achievable, a smaller one is too, so the search can discard half the range each time.' },
    { name: 'Prefix minimum', text: 'Track the smallest prefix that is far enough behind to test each new endpoint in one pass.' },
    { name: 'Shift then sum', text: 'Subtracting the guess from every value turns the average test into a sum test.' },
  ],
};
