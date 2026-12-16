// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1197, title: 'Minimum Knight Moves', relation: 'similar_to', pattern: 'state with orientation' },
  { number: 773, title: 'Sliding Puzzle', relation: 'similar_to', pattern: 'state with orientation' },
  { number: 1091, title: 'Shortest Path in Binary Matrix', relation: 'similar_to', pattern: 'state with orientation' },
];

export const template = {
  category: 'Breadth-First Search',
  pattern: 'State with orientation',
  templateName: 'bfs-with-orientation',
  title: 'Minimum Moves to Reach Target with Rotations',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'State', text: 'Add orientation to the position.' },
    { name: 'Moves', text: 'Change allowed moves and their clearance rules.' },
  ],
  patterns: [
    { name: 'Visited by full state', text: 'Include orientation in the key.' },
    { name: 'Level by level', text: 'Count rings to get the distance.' },
  ],
};
