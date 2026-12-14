// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a window over runs of one letter that allows one swap with a spare copy elsewhere.
import { python } from './algorithm';

const SIMILAR = [
  { number: 424, title: 'Longest Repeating Character Replacement', relation: 'similar_to', pattern: 'a window with a count of the most common letter' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'a sliding window over the text' },
  { number: 340, title: 'Longest Substring with At Most K Distinct Characters', relation: 'similar_to', pattern: 'a window with a limit on distinct letters' },
];

export const template = {
  category: 'String',
  pattern: 'Sliding window on runs',
  templateName: 'window-run-swap',
  title: 'Swap for longest repeated character substring',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count of each letter', text: 'Count each letter in the whole text, and check that a swap is available.' },
    { name: 'Return the substring', text: 'Return the best substring instead of its length.' },
    { name: 'Other swap count', text: 'Allow more than one swap with a larger window.' },
  ],
  patterns: [
    { name: 'Run with a gap', text: 'A repeated run can be extended by one letter from elsewhere in the text.' },
    { name: 'Need a spare letter', text: 'A swap is only useful when another copy of the letter exists outside the run.' },
    { name: 'Window count', text: 'The longest valid window is found in one pass.' },
  ],
};
