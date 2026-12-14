// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template builds a two-dimensional prefix table once, then answers any rectangle with four lookups.
import { python } from './algorithm';

const SIMILAR = [
  { number: 304, title: 'Range Sum Query 2D - Immutable', relation: 'variation_of', pattern: 'the same prefix table, with the query rectangle given by the caller' },
  { number: 1074, title: 'Number of Submatrices That Sum to Target', relation: 'similar_to', pattern: 'prefix sums turn each rectangle into a difference of four corners' },
  { number: 2132, title: 'Stamping the Grid', relation: 'similar_to', pattern: 'two-dimensional prefix sums check whether a rectangle is free' },
];

export const template = {
  category: 'Prefix Sums',
  pattern: 'Build a 2D prefix table, then read rectangles',
  templateName: 'prefix-table-rectangle',
  title: 'Sum each square block by prefix sums',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different block shape', text: 'Use a rectangle with its own radii for rows and columns; the four corner lookups stay the same.' },
    { name: 'Maximum instead of sum', text: 'A prefix table answers sums, not maxima; a different structure is needed for range maxima.' },
    { name: 'Return value', text: 'Return the average per block by dividing the sum by the number of cells, clipped at the edges.' },
  ],
  patterns: [
    { name: 'Four corners', text: 'The sum of any block is the total up to its bottom-right corner, minus the two strips, plus the overlap added back.' },
    { name: 'Clip at the edges', text: 'Block bounds are clipped to the matrix, so the lookups never leave the table.' },
    { name: 'One table, many reads', text: 'The table is built once in linear time, then each cell costs four reads.' },
  ],
};
