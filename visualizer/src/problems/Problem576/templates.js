// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a layered grid count: each layer is the number of ways to stand on each cell after one more move.
import { python } from './algorithm';

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'variation_of', pattern: 'the same grid count without a boundary exit' },
  { number: 688, title: 'Knight Probability in Chessboard', relation: 'similar_to', pattern: 'a layered probability over moves that stay on the board' },
  { number: 329, title: 'Longest Increasing Path in a Matrix', relation: 'similar_to', pattern: 'a grid walk with memoised counts' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Layered count of paths',
  templateName: 'layered-path-count',
  title: 'Out of boundary paths',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Probability', text: 'Track the probability of each move instead of the count.' },
    { name: 'Obstacles', text: 'Mark blocked cells and skip them in each layer.' },
    { name: 'Fixed length', text: 'Count paths of exactly k moves and ignore the boundary until the end.' },
  ],
  patterns: [
    { name: 'One layer per move', text: 'Each layer holds the number of ways to be at each cell after one more move.' },
    { name: 'Exit counts', text: 'Each move that steps off the grid adds the current ways to the answer.' },
    { name: 'Modulo', text: 'The count is kept modulo 1000000007 at each step.' },
  ],
};
