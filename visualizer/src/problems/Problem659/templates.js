// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Extend or start a run.
import { python } from './algorithm';

const SIMILAR = [
  { number: 846, title: 'Hand of Straights', relation: 'similar_to', pattern: 'groups sorted values into consecutive runs' },
  { number: 1296, title: 'Divide Array in Sets of K Consecutive Numbers', relation: 'similar_to', pattern: 'builds consecutive groups from counts' },
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'works with chains of consecutive values' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Extend or start a run',
  templateName: 'extend-or-start-run',
  title: 'Split Array into Consecutive Subsequences',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other length', text: 'Change the minimum run length.' },
    { name: 'Heap version', text: 'Track run lengths in a heap per ending value.' },
  ],
  patterns: [
    { name: 'Prefer extending', text: 'Extending an existing run is always at least as good as starting a new one.' },
    { name: 'Count availability', text: 'Keep counts of values left and of runs ending at each value.' },
  ],
};
