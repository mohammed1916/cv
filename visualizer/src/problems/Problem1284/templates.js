// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is BFS over bit masks: each matrix is one state, each flip is a move, and the shortest route to the all-zero mask is the answer.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1293, title: 'Shortest Path in a Grid with Obstacles Elimination', relation: 'similar_to', pattern: 'BFS over a small extra state' },
  { number: 864, title: 'Shortest Path to Get All Keys', relation: 'similar_to', pattern: 'BFS over a cell plus a bit mask' },
  { number: 752, title: 'Open the Lock', relation: 'similar_to', pattern: 'BFS over configurations as states' },
];

export const template = {
  category: 'Graph',
  pattern: 'BFS over bit-mask states',
  templateName: 'bfs-bitmask',
  title: 'Minimum number of flips to convert binary matrix to zero matrix',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Gaussian elimination', text: 'Treat the flips as linear equations over GF(2); the answer is the minimum over solutions.' },
    { name: 'Smaller grid', text: 'For very small grids, an exhaustive search over all flip subsets is enough.' },
    { name: 'Stop early', text: 'Return as soon as the zero mask is reached in BFS order.' },
  ],
  patterns: [
    { name: 'Flip is XOR', text: 'A flip toggles a cell and its neighbours, which is an XOR with a fixed mask.' },
    { name: 'Mask is state', text: 'A matrix becomes one integer, so states can be stored in a set.' },
    { name: 'Breadth-first order', text: 'The first time zero is reached is the fewest flips.' },
  ],
};
