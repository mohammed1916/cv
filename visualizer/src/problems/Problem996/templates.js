// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a permutation search where each new value must pass a pair rule with the previous one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'a backtracking search over orderings' },
  { number: 47, title: 'Permutations II', relation: 'similar_to', pattern: 'skipping repeated values to avoid duplicate work' },
  { number: 526, title: 'Beautiful Arrangement', relation: 'similar_to', pattern: 'a search that checks a rule against the last choice' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Permutations with a valid adjacency rule',
  templateName: 'permutation-adjacency-backtrack',
  title: 'Number of squareful arrays',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count of pairs', text: 'Precompute which pairs are valid to speed up the search.' },
    { name: 'Duplicate skip', text: 'Sort the values and skip repeats at each level.' },
    { name: 'Other rule', text: 'Change the pair test; the search stays the same.' },
  ],
  patterns: [
    { name: 'Check the last choice', text: 'A new value is accepted only when it works with the value placed before it.' },
    { name: 'Skip repeats', text: 'Equal values at one level give the same branch, so only one is tried.' },
    { name: 'Undo on return', text: 'The value is removed from the list before the next choice.' },
  ],
};
