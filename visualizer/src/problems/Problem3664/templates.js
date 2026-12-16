// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Try the only-x counts',
  templateName: 'problem3664-main',
  title: 'Two-Letter Card Game',
  similarProblems: [
    { number: 2131, title: 'Longest Palindrome by Concatenating Two Letter Words', relation: 'similar_to', pattern: 'pair up two-letter items by letter order' },
    { number: 2744, title: 'Find Maximum Number of String Pairs', relation: 'similar_to', pattern: 'match each item with its reverse' },
  ],
  code: python,
  commonChanges: [
    { name: 'Three letters', text: 'With a larger alphabet, group cards by letter set instead of by position of one letter.' },
    { name: 'Weights on pairs', text: 'If pairs score differently, replace the pair count with the weighted sum in each trial.' },
  ],
  patterns: [
    { name: 'Group the cards', text: 'Sort cards into x-first, x-second and only-x groups before pairing.' },
    { name: 'Edge case', text: 'Odd leftover cards stay unpaired, so each trial uses floor of half the count.' },
  ],
};
