// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 79, title: 'Word Search', relation: 'similar_to', pattern: 'grid dfs with undo' },
  { number: 980, title: 'Unique Paths III', relation: 'similar_to', pattern: 'grid dfs with undo' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'grid dfs with undo' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Grid DFS with undo',
  templateName: 'grid-dfs-backtrack',
  title: 'Path with Maximum Gold',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Start', text: 'Start from each qualifying cell.' },
    { name: 'Objective', text: 'Track max sum instead of path existence.' },
  ],
  patterns: [
    { name: 'Mark and unmark', text: 'Restore the cell after exploring.' },
    { name: 'Try all four directions', text: 'Branch to neighbours that are valid.' },
  ],
};
