// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Count question marks and sums.
import { python } from './algorithm';

export const template = {
  category: 'Game Theory',
  pattern: 'Count question marks and sums',
  templateName: 'sum-game',
  title: 'Sum Game',
  similarProblems: [
    { number: 292, title: 'Nim Game', relation: 'general_pattern', pattern: 'parity and counts decide a game' },
    { number: 877, title: 'Stone Game', relation: 'general_pattern', pattern: 'two-player game with a clean closing rule' },
    { number: 486, title: 'Predict the Winner', relation: 'general_pattern', pattern: 'who wins from the structure of the game' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other players', text: 'Change who moves first and flip the parity test.' },
    { name: 'More digits', text: 'Use the same counts for a longer string.' },
    { name: 'Equal halves', text: 'If the sums differ by a fixed gap, Alice needs a different parity.' },
  ],
  patterns: [
    { name: 'Odd number of marks', text: 'If the count of question marks is odd, Alice wins.' },
    { name: 'Balance check', text: 'With an even count, Bob wins only when the sum gap exactly matches nine times half the difference in question marks between the halves.' },
    { name: 'Sums and counts', text: 'Compare the left sum with the right sum plus the effect of the marks.' },
  ],
};
