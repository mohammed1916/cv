// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries each subset of the available items by backtracking, keeping the running score and undoing each choice on the way back.
import { python } from './algorithm';

const SIMILAR = [
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'chooses items one at a time and undoes each choice' },
  { number: 39, title: 'Combination Sum', relation: 'similar_to', pattern: 'chooses items from a start point and adds their values' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'marks used items and unmarks them on backtrack' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Subsets with counts',
  templateName: 'subset-backtrack-counts',
  title: 'Maximum score words formed by letters',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Pruning', text: 'Skip a branch early when the letters cannot cover the remaining word.' },
    { name: 'Best value only', text: 'Track only the best score instead of the set of words.' },
    { name: 'Repeat allowed', text: 'Allow each letter to repeat by not subtracting its count.' },
  ],
  patterns: [
    { name: 'Take or skip', text: 'Each word is taken or skipped, which gives every subset once.' },
    { name: 'Undo on return', text: 'The letter counts are restored after each branch, so the next branch starts fresh.' },
    { name: 'Exponential but small', text: 'The number of words is small, so the subsets stay manageable.' },
  ],
};
