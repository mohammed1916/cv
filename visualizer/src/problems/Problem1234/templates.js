// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a sliding window: grow on the right, and shrink on the left while the window stays valid.
import { python } from './algorithm';

const SIMILAR = [
  { number: 76, title: 'Minimum Window Substring', relation: 'similar_to', pattern: 'a window grows until it covers the needed counts, then shrinks while it still covers them' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'the window shrinks from the left when a letter would exceed its limit' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'variation_of', pattern: 'the shortest window meeting a sum target, shrunk from the left once it qualifies' },
];

export const template = {
  category: 'Sliding Window',
  pattern: 'Shortest valid window by two pointers',
  templateName: 'shortest-valid-window',
  title: 'Shortest replaceable window',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different target counts', text: 'Change the target per letter; the validity test is the only line that changes.' },
    { name: 'Longest instead of shortest', text: 'Record the best length when the window is valid, and let the window grow without shrinking.' },
    { name: 'Return value', text: 'Return the window bounds, or the length, from the same two pointers.' },
  ],
  patterns: [
    { name: 'Valid outside is the condition', text: 'The window is valid when the letters outside it fit the target, so shrinking must keep that property.' },
    { name: 'Right pointer always moves', text: 'The right pointer advances once per letter, so the whole pass is linear.' },
    { name: 'Record before shrinking', text: 'The best length is recorded while the window is valid, before the left pointer moves.' },
  ],
};
