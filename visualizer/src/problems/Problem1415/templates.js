// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds answers in sorted order by branch: count how many completions each branch holds, and skip whole branches until the rank falls inside one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'counts the completions of each prefix to jump to the k-th arrangement' },
  { number: 77, title: 'Combinations', relation: 'similar_to', pattern: 'builds items in sorted order by backtracking' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'enumerates arrangements by choosing one item per position' },
];

export const template = {
  category: 'Backtracking in sorted order',
  pattern: 'Count branches to skip',
  templateName: 'count-branches-kth',
  title: 'The k-th happy string',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other alphabet', text: 'Change the letters; the branch count is the same.' },
    { name: 'Other length', text: 'Change the length n; the branch size is two to the power of the remaining length.' },
    { name: 'Return the path', text: 'Keep the letters chosen along the walk to build the answer.' },
  ],
  patterns: [
    { name: 'Branch sizes give the rank', text: 'Each first letter heads a block of equal size, so the rank picks the block without listing it.' },
    { name: 'Skip whole blocks', text: 'A block that comes before the target is skipped in one step.' },
    { name: 'Descend once per position', text: 'The walk makes one choice per position, so it is linear in the length.' },
  ],
};
