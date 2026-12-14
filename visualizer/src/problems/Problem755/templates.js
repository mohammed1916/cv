// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template drops one unit at a time and lets it flow to the lowest reachable cell, preferring the left side.
import { python } from './algorithm';

const SIMILAR = [
  { number: 42, title: 'Trapping Rain Water', relation: 'similar_to', pattern: 'water settles where the ground dips between higher walls' },
  { number: 11, title: 'Container With Most Water', relation: 'similar_to', pattern: 'reasons about the height of water between two walls' },
  { number: 407, title: 'Trapping Rain Water II', relation: 'variation_of', pattern: 'the same settling of water in a grid, flowing towards the lowest reachable cell' },
];

export const template = {
  category: 'Simulation',
  pattern: 'Drop one unit, flow to the lowest',
  templateName: 'drop-unit-flow-lowest',
  title: 'Pour water',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Prefer the right', text: 'Change the direction tie-break so the unit tries the right side first.' },
    { name: 'Bulk drop', text: 'Settle a whole volume at once instead of one unit at a time, when the result is the same.' },
    { name: 'Two dimensions', text: 'Flow to the lowest neighbour in a grid with a priority search.' },
  ],
  patterns: [
    { name: 'Lowest reachable spot', text: 'Each unit settles where the ground is lowest among the cells it can reach from its drop point.' },
    { name: 'Left first on ties', text: 'When two spots are equally low, the left one is chosen, which fixes the result.' },
    { name: 'Units placed in order', text: 'Each unit sees the water already placed, so the simulation runs one unit after another.' },
  ],
};
