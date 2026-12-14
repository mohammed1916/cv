// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a sliding window over the books, growing the right end while the total stays within the limit.
import { python } from './algorithm';

const SIMILAR = [
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'a window that moves while its sum stays within a bound' },
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a window with a budget' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'a sliding window that grows and shrinks' },
];

export const template = {
  category: 'Sliding window',
  pattern: 'Grow while the budget holds',
  templateName: 'window-budget-grow',
  title: 'Maximum books under a shelf limit',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Minimum', text: 'Find the shortest window instead.' },
    { name: 'Other budget', text: 'Change the limit.' },
    { name: 'Count only', text: 'Count the windows instead.' },
  ],
  patterns: [
    { name: 'Right grows', text: 'The right end moves to take another book.' },
    { name: 'Left shrinks', text: 'The left end moves when the budget is exceeded.' },
    { name: 'One pass', text: 'Each book enters and leaves once.' },
  ],
};
