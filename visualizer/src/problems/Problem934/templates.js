// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a flood fill that labels one region, then a breadth-first search that grows from it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'a flood fill marks every cell of one island so the island is counted or isolated once' },
  { number: 695, title: 'Max Area of Island', relation: 'similar_to', pattern: 'the flood fill returns a size, measured per island' },
  { number: 1020, title: 'Number of Enclaves', relation: 'variation_of', pattern: 'a flood from the border removes the cells that can reach the edge, leaving the enclosed ones' },
];

export const template = {
  category: 'Grid BFS',
  pattern: 'Label one region, then breadth-first expansion',
  templateName: 'flood-then-bfs-layers',
  title: 'Shortest connection between two regions',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Diagonal moves', text: 'Add the diagonal neighbours to the expansion; the layer count is still the answer.' },
    { name: 'Cost per cell', text: 'Use a weighted queue when cells cost different amounts; the flood labelling stays the same.' },
    { name: 'Return value', text: 'Return the cells on the bridge, using the parent of each cell recorded during expansion.' },
  ],
  patterns: [
    { name: 'Label before measuring', text: 'The region must be isolated before distances start, or the two islands are confused.' },
    { name: 'Layers are distances', text: 'Each full ring of expansion adds one to the distance, so the first touch is the minimum.' },
    { name: 'Marks in place', text: 'Negative values in the grid record the layer reached, so the visited set and the layers are one array.' },
  ],
};
