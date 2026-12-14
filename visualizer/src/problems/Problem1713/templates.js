// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the longest increasing subsequence: the matched part of the target keeps the target order, so only the longest such run is kept.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'variation_of', pattern: 'keep the smallest tail for each run length and place each value with a binary search' },
  { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'a subsequence match between two sequences, where each choice keeps or skips an element' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Longest increasing subsequence on positions',
  templateName: 'lis-on-mapped-positions',
  title: 'Minimum insertions to make a target a subsequence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Missing values', text: 'Values of the array that are not in the target are ignored, so they never extend the run.' },
    { name: 'Repeated values', text: 'Each target value maps to one position, so repeated values in the array are matched only once per target slot.' },
    { name: 'No match', text: 'When no array value appears in the target, the answer is the full target length.' },
  ],
  patterns: [
    { name: 'Map to positions', text: 'Replacing each array value by its position in the target turns the problem into finding one increasing run.' },
    { name: 'Keep the smallest tail', text: 'For each run length, only the smallest ending position is kept, so the next value can be placed with a search.' },
    { name: 'Insertions are the rest', text: 'Every target element outside the chosen run must be inserted, so the answer is the target length minus the run length.' },
  ],
};
