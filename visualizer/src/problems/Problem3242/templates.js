// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 289, title: "Game of Life", relation: "similar_to", pattern: "read the neighbours of a cell in a grid" },
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: "similar_to", pattern: "precomputed table of grid sums" },
];

export const template = {
  category: 'Array',
  pattern: 'Position table at build time',
  templateName: 'approach-position-table-at-build-time',
  title: 'Design Neighbor Sum Service',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Diagonal neighbours", text: "Use the four diagonal offsets for the second query type." },
    { name: "Lookup table", text: "Build a map from value to position once, so each query reads in constant time." },
    { name: "Edge cells", text: "Skip offsets that leave the grid." },
  ],
  patterns: [
    { name: "Position table", text: "Store each value position at build time." },
    { name: "Fixed offsets", text: "Add up to four neighbour values at fixed offsets." },
  ],
};
