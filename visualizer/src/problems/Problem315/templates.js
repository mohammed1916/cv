// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a Fenwick tree over value ranks, filled from right to left, so each query counts the smaller values already seen.
import { python } from './algorithm';

const SIMILAR = [
  { number: 327, title: 'Count of Range Sum', relation: 'similar_to', pattern: 'prefix sums counted with an ordered structure' },
  { number: 493, title: 'Reverse Pairs', relation: 'similar_to', pattern: 'counting smaller values to the right during a merge' },
  { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'a Fenwick tree over compressed values' },
];

export const template = {
  category: 'Binary indexed tree',
  pattern: 'Count smaller items to the right',
  templateName: 'bit-rank-counting',
  title: 'Count of smaller numbers after self',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Merge sort version', text: 'Count during a merge; each pair from the right half is counted once.' },
    { name: 'Value compression', text: 'Map values to ranks first so the tree is small even for large inputs.' },
    { name: 'Count to the left', text: 'Traverse from left to right and count smaller items already inserted.' },
  ],
  patterns: [
    { name: 'Right to left', text: 'Process from the end, so each value only needs the smaller values already inserted.' },
    { name: 'Rank index', text: 'Each value is stored at its rank so a prefix query counts how many smaller values are present.' },
    { name: 'Duplicates', text: 'Equal values need a strict-less query, so the count excludes them.' },
  ],
};
