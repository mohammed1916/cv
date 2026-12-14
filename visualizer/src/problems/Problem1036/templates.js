// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a breadth-first search with a set of blocked cells and a visited set.
import { python } from './algorithm';

const SIMILAR = [
  { number: 994, title: 'Rotting Oranges', relation: 'similar_to', pattern: 'breadth-first layers over a grid with blocked cells' },
  { number: 1091, title: 'Shortest Path in Binary Matrix', relation: 'similar_to', pattern: 'a shortest path over grid moves with a visited check' },
  { number: 490, title: 'The Maze', relation: 'similar_to', pattern: 'a walk over grid cells that stops at walls' },
];

export const template = {
  category: 'Graph search',
  pattern: 'Breadth-first search with a blocked set',
  templateName: 'bfs-blocked-grid',
  title: 'Escape a large maze',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Area limit', text: 'Stop the search once it has visited enough cells to show it can escape.' },
    { name: 'Diagonal moves', text: 'Add the diagonal moves to the neighbour list.' },
    { name: 'Bidirectional search', text: 'Search from the source and the target and meet in the middle.' },
  ],
  patterns: [
    { name: 'Blocked cells are a set', text: 'Blocked cells sit in a set, so each check is a constant-time lookup.' },
    { name: 'Visited marks the frontier', text: 'Each cell is added to the queue once, and the visited set stops repeats.' },
    { name: 'Escape by size', text: 'Reaching a large enough visited count means the maze can be left.' },
  ],
};
