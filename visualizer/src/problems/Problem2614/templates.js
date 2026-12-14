// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template visits a fixed set of cells, here the two diagonals, and keeps the best value that passes a test.
import { python } from './algorithm';

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'a primality test over a range of integers, with the answer kept as a maximum or count' },
  { number: 1748, title: 'Sum of Unique Elements', relation: 'similar_to', pattern: 'a count per value, then a pass that keeps the values that qualify' },
  { number: 1975, title: 'Maximum Matrix Sum', relation: 'similar_to', pattern: 'a fixed pass over the matrix cells, with a rule applied per cell' },
];

export const template = {
  category: 'Grid Scan',
  pattern: 'Visit a fixed cell set, keep the best passing value',
  templateName: 'fixed-cells-best-prime',
  title: 'Largest prime on the diagonals',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different cell set', text: 'Visit a row, a border, or a knight pattern instead of the diagonals; the scan changes only in its index test.' },
    { name: 'Largest with another test', text: 'Keep the best value under a different condition; the scan order stays.' },
    { name: 'Return value', text: 'Return the cell where the best value sits.' },
  ],
  patterns: [
    { name: 'Membership by index', text: 'A cell is on a diagonal when its row equals its column or its row plus column equals size minus one.' },
    { name: 'Count shared cells once', text: 'The centre of an odd matrix is on both diagonals, so the scan visits each cell once and does not double count it.' },
    { name: 'Trial division bounds the test', text: 'A primality test only needs divisors up to the square root of the value.' },
  ],
};
