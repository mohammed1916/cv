// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template collects the cells holding a 1 in each image, then votes for each shift that lines a pair of them up.
import { python } from './algorithm';

const SIMILAR = [
  { number: 832, title: 'Flipping an Image', relation: 'similar_to', pattern: 'moves values between cells of a square grid by index arithmetic' },
  { number: 48, title: 'Rotate Image', relation: 'similar_to', pattern: 'maps each cell to a new cell in a square matrix' },
  { number: 289, title: 'Game of Life', relation: 'similar_to', pattern: 'counts the live neighbours of each cell in a grid' },
];

export const template = {
  category: 'Matrices',
  pattern: 'Vote for shifts',
  templateName: 'pairwise-shift-vote',
  title: 'Image overlap',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Dense grid', text: 'Shift the whole grid with a 2D convolution when the images are dense; the vote is the same sum.' },
    { name: 'Largest overlap at one shift', text: 'Report the shift as well as the count by storing the key of the best vote.' },
    { name: 'Non-square', text: 'Use the row and column sizes separately when the images are not square.' },
  ],
  patterns: [
    { name: 'Pairs decide the shift', text: 'Only a pair of ones can overlap, and the shift that aligns the pair is its vote.' },
    { name: 'Count votes', text: 'The shift with the most votes has the most overlapping ones.' },
    { name: 'Quadratic in the ones', text: 'Each pair of ones is considered once, so the work grows with the number of ones squared.' },
  ],
};
