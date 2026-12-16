// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 877, title: 'Stone Game', relation: 'similar_to', pattern: 'game dp with suffix sums' },
  { number: 1406, title: 'Stone Game III', relation: 'similar_to', pattern: 'game dp with suffix sums' },
  { number: 486, title: 'Predict the Winner', relation: 'similar_to', pattern: 'game dp with suffix sums' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Game DP with suffix sums',
  templateName: 'suffix-sum-game',
  title: 'Stone Game II',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Take rule', text: 'Change which piles may be taken and how the allowed amount grows.' },
    { name: 'Score', text: 'Track the difference between players instead of one player\'s total.' },
  ],
  patterns: [
    { name: 'State = position plus limit', text: 'Memoize on how many piles remain and the current take limit.' },
    { name: 'Suffix sums', text: 'The opponent gets the rest, so subtract their best from the suffix total.' },
  ],
};
