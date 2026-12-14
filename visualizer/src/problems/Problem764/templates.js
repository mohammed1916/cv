// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is directional run lengths: for each cell, count the consecutive ones in four directions and keep the smallest arm as the plus size.
import { python } from './algorithm';

const SIMILAR = [
  { number: 221, title: 'Maximal Square', relation: 'similar_to', pattern: 'a DP over neighbouring cells sets the size from the smallest neighbour' },
  { number: 85, title: 'Maximal Rectangle', relation: 'similar_to', pattern: 'run lengths per row combined into a largest area' },
  { number: 1504, title: 'Count Submatrices With All Ones', relation: 'similar_to', pattern: 'run lengths per row used to count rectangles' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Directional run lengths',
  templateName: 'directional-run-lengths',
  title: 'Largest plus sign',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Four passes', text: 'Compute each direction in its own pass over the grid, then take the minimum at every cell.' },
    { name: 'Blocked cells', text: 'A blocked cell has arm length zero, so the run counts stop at it.' },
    { name: 'Count all sizes', text: 'Instead of the largest, count how many cells have each plus size.' },
  ],
  patterns: [
    { name: 'Min of four arms', text: 'The plus size at a cell is the smallest of its four run lengths.' },
    { name: 'Two sweeps', text: 'Reading each row and column in both directions gives every run length in linear time.' },
    { name: 'Blocked mask', text: 'A cell in a forbidden list is treated as a zero, which removes it from every arm.' },
  ],
};
