import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 45, title: 'Jump Game II', relation: 'similar_to', pattern: 'fewest jumps through an array' },
  { number: 55, title: 'Jump Game', relation: 'general_pattern', pattern: 'reach by bounded jumps' },
  { number: 1306, title: 'Jump Game III', relation: 'general_pattern', pattern: 'jump search over positions' },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimum-number-of-visited-cells-in-a-grid",
  title: "Minimum Number of Visited Cells in a Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Only right jumps', text: 'If only right jumps were allowed, the column search disappears.' },
    { name: 'Largest step first', text: 'Stopping at the farthest reach gives a greedy variant for some jump games.' },
  ],
  patterns: [
    { name: 'Best earlier cell', text: 'Each cell takes one more than the best cell that can jump into it.' },
    { name: 'Row and column heaps', text: 'Keep per-row and per-column heaps ordered by distance.' },
  ],
};
