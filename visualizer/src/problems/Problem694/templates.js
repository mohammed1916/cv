// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Shape signature per island.
import { python } from './algorithm';

const SIMILAR = [
  { number: 695, title: 'Max Area of Island', relation: 'similar_to', pattern: 'flood fills each island in a grid' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'counts islands with a flood fill' },
  { number: 711, title: 'Number of Distinct Islands II', relation: 'variation_of', pattern: 'counts shapes that may also be rotated or flipped' },
];

export const template = {
  category: 'Grid DFS',
  pattern: 'Shape signature per island',
  templateName: 'island-shape-signature',
  title: 'Number of Distinct Islands',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Walk signature', text: 'Record the direction of each move of the walk instead of offsets.' },
    { name: 'Rotations', text: 'Normalize with rotations and flips for the harder form.' },
  ],
  patterns: [
    { name: 'Relative cells', text: 'Subtract the first cell so position does not matter.' },
    { name: 'Set of shapes', text: 'A set of signatures counts each shape once.' },
  ],
};
