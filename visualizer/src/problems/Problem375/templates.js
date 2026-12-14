// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an interval table where each cell is the best worst-case cost over the guesses in that interval.
import { python } from './algorithm';

const SIMILAR = [
  { number: 374, title: 'Guess Number Higher or Lower', relation: 'variation_of', pattern: 'the same guessing game with a single guess per round' },
  { number: 486, title: 'Predict the Winner', relation: 'similar_to', pattern: 'a minimax game over intervals' },
  { number: 1690, title: 'Stone Game VII', relation: 'similar_to', pattern: 'an interval table where each player picks an end' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Interval minimax table',
  templateName: 'interval-minimax',
  title: 'Guess number higher or lower II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Binary search version', text: 'Guess with a binary search pattern; the cost is different from the worst case.' },
    { name: 'Count of rounds', text: 'Count rounds instead of cost, with a different base case.' },
    { name: 'Larger range', text: 'The interval table grows with the range; a memo keeps it manageable.' },
  ],
  patterns: [
    { name: 'Worst case per interval', text: 'For each guess, the cost is the guess plus the worse of the two sides.' },
    { name: 'Choose the best guess', text: 'The answer is the smallest worst-case cost over all guesses in the interval.' },
    { name: 'Shorter intervals first', text: 'Fill the table by increasing interval length so each sub-answer is ready.' },
  ],
};
