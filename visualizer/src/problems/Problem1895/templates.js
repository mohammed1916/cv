// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses prefix sums along rows, columns and diagonals, so each candidate square is checked in constant time.
import { python } from './algorithm';

const SIMILAR = [
  { number: 304, title: 'Range Sum Query 2D - Immutable', relation: 'similar_to', pattern: 'prefix sums over a grid' },
  { number: 1277, title: 'Count Square Submatrices with All Ones', relation: 'similar_to', pattern: 'square checks on a grid' },
  { number: 221, title: 'Maximal Square', relation: 'similar_to', pattern: 'grows squares from each cell' },
];

export const template = {
  category: 'Prefix sums',
  pattern: 'Prefix sums per row, column and diagonal',
  templateName: 'prefix-sums-square-check',
  title: 'Largest magic square',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different target', text: 'Change the value that every line must match.' },
    { name: 'Smaller search', text: 'Try sizes from the largest down and stop at the first match.' },
    { name: 'Lines only', text: 'Check only the rows and columns.' },
  ],
  patterns: [
    { name: 'Lines in constant time', text: 'Prefix sums give each line sum without a loop.' },
    { name: 'Largest first', text: 'Trying the largest size first stops the search early.' },
    { name: 'Diagonal sums', text: 'Diagonal prefix sums cover both diagonals.' },
  ],
};
