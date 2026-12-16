// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Check every pair of diagonal points',
  templateName: 'approach-check-every-pair-of-diagonal-points',
  title: 'Maximum Area Rectangle With Point Constraints II',
  similarProblems: [
    { number: 3380, title: 'Maximum Area Rectangle With Point Constraints I', relation: 'similar_to', pattern: 'same rectangle test on a smaller input' },
    { number: 939, title: 'Minimum Area Rectangle', relation: 'similar_to', pattern: 'axis-aligned rectangles from point pairs' },
    { number: 963, title: 'Minimum Area Free Rectangle', relation: 'similar_to', pattern: 'rectangle from a diagonal pair' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Smallest area', text: 'Keep the minimum area instead of the maximum, with the same empty-rectangle test.' },
    { name: 'Rotated rectangles', text: 'If any angle is allowed, pair edges by direction and length, not by x and y.' },
    { name: 'Border points', text: 'Decide whether a point on the border blocks the rectangle; only the inside test changes.' },
  ],
  patterns: [],
};
