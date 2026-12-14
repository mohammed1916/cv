// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts paths with a dynamic table of remainders modulo k, so each cell stores the count for each remainder.
import { python } from './algorithm';

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'counts paths over a grid' },
  { number: 64, title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'a table over grid cells' },
  { number: 1219, title: 'Path with Maximum Gold', relation: 'similar_to', pattern: 'a path search over a grid' },
];

export const template = {
  category: 'Grid dynamic programming',
  pattern: 'Remainder counts per cell',
  templateName: 'grid-remainder-counts',
  title: 'Paths whose sum is divisible by k',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Minimum', text: 'Keep the smallest sum for each remainder.' },
    { name: 'Modulo answer', text: 'Take the count modulo the required prime.' },
    { name: 'Diagonal moves', text: 'Add the diagonal moves to the table.' },
  ],
  patterns: [
    { name: 'Remainder is the state', text: 'Only the sum modulo k matters for divisibility.' },
    { name: 'Two moves in', text: 'A cell takes counts from above and from the left.' },
    { name: 'Table size', text: 'The table has one count per cell and remainder.' },
  ],
};
