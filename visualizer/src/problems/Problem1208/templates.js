// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'cost bounded window' },
  { number: 424, title: 'Longest Repeating Character Replacement', relation: 'similar_to', pattern: 'cost bounded window' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'cost bounded window' },
];

export const template = {
  category: 'Sliding Window',
  pattern: 'Cost bounded window',
  templateName: 'cost-bounded-window',
  title: 'Get Equal Substrings Within Budget',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Cost', text: 'Change the per-position cost function.' },
    { name: 'Objective', text: 'Count windows rather than the longest.' },
  ],
  patterns: [
    { name: 'Shrink on overflow', text: 'Move left while the budget is exceeded.' },
    { name: 'Longest seen', text: 'Record the max width after each step.' },
  ],
};
