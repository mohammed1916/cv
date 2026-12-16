// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 221, title: 'Maximal Square', relation: 'similar_to', pattern: 'directional run counts' },
  { number: 1277, title: 'Count Square Submatrices with All Ones', relation: 'similar_to', pattern: 'directional run counts' },
  { number: 85, title: 'Maximal Rectangle', relation: 'similar_to', pattern: 'directional run counts' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Directional run counts',
  templateName: 'border-square-runs',
  title: 'Largest 1-Bordered Square',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Filled vs border', text: 'A filled square needs the min of three neighbours; a border square needs run lengths on all four sides.' },
    { name: 'Count vs largest', text: 'Sum the valid squares instead of tracking the maximum side.' },
  ],
  patterns: [
    { name: 'Run-length precompute', text: 'Store lengths of ones up and left at every cell.' },
    { name: 'Try large sizes first', text: 'Check from the biggest possible side downward and stop at the first fit.' },
  ],
};
