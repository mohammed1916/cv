// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template slides a window that keeps only distinct values, growing on the right and shrinking on the left when a repeat appears.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'variation_of', pattern: 'the same window with a set of distinct values' },
  { number: 713, title: 'Subarray Product Less Than K', relation: 'similar_to', pattern: 'a sliding window with a running value' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'a window that shrinks while a condition holds' },
];

export const template = {
  category: 'Sliding window',
  pattern: 'Sliding window with a set',
  templateName: 'window-distinct-set',
  title: 'Maximum erasure value',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Score', text: 'Change the score of the window; the set logic is unchanged.' },
    { name: 'Repeats allowed', text: 'Count repeats in a map instead of a set.' },
    { name: 'Maximum length', text: 'Stop growing the window at a fixed length.' },
  ],
  patterns: [
    { name: 'Shrink to remove the repeat', text: 'Removing values from the left until the repeat leaves keeps the window valid.' },
    { name: 'Running sum', text: 'The window sum is updated as values enter and leave.' },
    { name: 'One pass', text: 'Each value enters and leaves the window once.' },
  ],
};
