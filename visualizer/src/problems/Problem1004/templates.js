// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sliding window with a budget: grow the right edge and shrink from the left only when the window breaks the limit.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'shrink the left edge when a repeat enters the window' },
  { number: 424, title: 'Longest Repeating Character Replacement', relation: 'similar_to', pattern: 'a window with a replacement budget' },
  { number: 487, title: 'Max Consecutive Ones II', relation: 'variation_of', pattern: 'one flip allowed, with the same window idea' },
];

export const template = {
  category: 'Sliding Window',
  pattern: 'Window with a budget',
  templateName: 'window-with-budget',
  title: 'Max consecutive ones III',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Budget of one', text: 'Use a single pointer for the last zero, which avoids the counter.' },
    { name: 'Return the window', text: 'Store the left and right edges of the best window as well as its size.' },
    { name: 'Shortest window', text: 'Shrink while the condition holds and record the minimum size instead.' },
  ],
  patterns: [
    { name: 'Right grows every step', text: 'Each value enters the window once, so the total work is linear.' },
    { name: 'Left shrinks on violation', text: 'Only the left edge moves when the budget is exceeded, and it moves past a counted zero.' },
    { name: 'Record after fixing', text: 'The best length is recorded after the window is valid again.' },
  ],
};
