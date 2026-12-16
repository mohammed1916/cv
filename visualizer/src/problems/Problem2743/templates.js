// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Sliding window with last positions',
  templateName: 'problem2743-main',
  title: 'Count Substrings Without Repeating Character',
  similarProblems: [
    { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'window that moves left past a repeat' },
    { number: 1695, title: 'Maximum Erasure Value', relation: 'similar_to', pattern: 'window of distinct values, one sum or count per step' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Move the left edge past any repeated character and add the window length at each step.' },
    { name: 'Allow some repeats', text: 'If a character may repeat up to a limit, keep a count per character and shrink only when a count passes the limit.' },
  ],
  patterns: [
    { name: 'Sliding window with last positions', text: 'Move the left edge past any repeated character and add the window length at each step.' },
    { name: 'Count every start', text: 'Each right end adds one substring per valid start, which equals the current window length.' },
  ],
};
