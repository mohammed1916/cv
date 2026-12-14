// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is BFS over states: each state is a cell plus the set of keys held, so the first time all keys are held is the shortest route.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1293, title: 'Shortest Path in a Grid with Obstacles Elimination', relation: 'variation_of', pattern: 'BFS over cell and remaining obstacle budget' },
  { number: 286, title: 'Walls and Gates', relation: 'similar_to', pattern: 'a multi-source BFS fills distances from many starts' },
  { number: 994, title: 'Rotting Oranges', relation: 'similar_to', pattern: 'BFS by layers from every starting cell' },
];

export const template = {
  category: 'Graph',
  pattern: 'BFS over key-mask states',
  templateName: 'bfs-key-mask',
  title: 'Shortest path to get all keys',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Two keys or fewer', text: 'Track the key set directly; a bitmask is not needed for a small number of keys.' },
    { name: 'Weighted doors', text: 'Use Dijkstra when doors and keys have different costs.' },
    { name: 'Return the path', text: 'Store the parent state for each visited state and rebuild the route.' },
  ],
  patterns: [
    { name: 'Key set is state', text: 'Two visits to one cell with different keys are different states.' },
    { name: 'Bit per key', text: 'Each key is one bit, so picking up a key is a bitwise OR.' },
    { name: 'First full set wins', text: 'Breadth-first order means the first state with every key is the shortest.' },
  ],
};
