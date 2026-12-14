// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a reverse greedy process: replace matching windows with wildcards until the target is all wildcards.
import { python } from './algorithm';

const SIMILAR = [
  { number: 79, title: 'Word Search', relation: 'similar_to', pattern: 'matching a pattern in a grid with backtracking' },
  { number: 282, title: 'Expression Add Operators', relation: 'similar_to', pattern: 'a search that undoes a choice on return' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'a recursive choice that is undone after each branch' },
];

export const template = {
  category: 'Stack',
  pattern: 'Greedy stamp matching',
  templateName: 'greedy-stamp-reverse',
  title: 'Stamping the sequence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Build forward', text: 'Stamp the target from blank and check the result instead.' },
    { name: 'Count stamps', text: 'Return the number of stamps used rather than the positions.' },
    { name: 'Wildcard letters', text: 'Treat already stamped letters as wildcards during matching.' },
  ],
  patterns: [
    { name: 'Reverse the process', text: 'Un-stamping replaces a matching window with wildcard marks.' },
    { name: 'Greedy windows', text: 'Each step replaces any window that matches the stamp with wildcards.' },
    { name: 'Stop when all marked', text: 'The process succeeds when every letter has become a wildcard.' },
  ],
};
