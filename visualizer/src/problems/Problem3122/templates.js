// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Dynamic programming over columns',
  templateName: 'approach-dynamic-programming-over-columns',
  title: 'Minimum Number of Operations to Satisfy Conditions',
  similarProblems: [
    { number: 265, title: 'Paint House II', relation: 'similar_to', pattern: 'pick a colour per column or row, neighbours different' },
    { number: 256, title: 'Paint House', relation: 'similar_to', pattern: 'DP with a different choice from the previous one' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'More columns', text: 'Longer grids only lengthen the DP.' },
    { name: 'Same neighbour allowed', text: 'If neighbours may match, take the best colour for every column independently.' },
  ],
  patterns: [
    { name: 'Cost per colour', text: 'For each column and colour, count cells that differ.' },
    { name: 'DP with previous', text: 'Add the best earlier cost whose colour differs.' },
  ],
};
