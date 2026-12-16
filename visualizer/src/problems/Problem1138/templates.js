// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 874, title: 'Walking Robot Simulation', relation: 'similar_to', pattern: 'grid walk with a coordinate map' },
  { number: 1041, title: 'Robot Bounded In Circle', relation: 'similar_to', pattern: 'grid walk with a coordinate map' },
  { number: 54, title: 'Spiral Matrix', relation: 'similar_to', pattern: 'grid walk with a coordinate map' },
];

export const template = {
  category: 'Simulation',
  pattern: 'Grid walk with a coordinate map',
  templateName: 'board-path-walk',
  title: 'Alphabet Board Path',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Move order', text: 'Change the order of vertical and horizontal moves when a corner of the board is a hole.' },
    { name: 'Board shape', text: 'Map each letter to a row and column once, then reuse that lookup for any board layout.' },
  ],
  patterns: [
    { name: 'Coordinate lookup', text: 'Convert items to (row, col) so each step is a difference.' },
    { name: 'Safe move order', text: 'Pick the move order that never crosses an invalid cell.' },
  ],
};
