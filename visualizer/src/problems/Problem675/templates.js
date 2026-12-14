// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template visits targets in order, and runs a breadth-first search between each pair of consecutive targets.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1091, title: 'Shortest Path in Binary Matrix', relation: 'similar_to', pattern: 'a breadth-first search over open grid cells for the shortest walk' },
  { number: 1926, title: 'Nearest Exit from Entrance in Maze', relation: 'similar_to', pattern: 'a breadth-first search from a start cell that stops at the first target' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'a grid search that explores open cells from a start point' },
];

export const template = {
  category: 'Graphs and grids',
  pattern: 'Sort targets, BFS between each pair',
  templateName: 'sorted-targets-bfs-legs',
  title: 'Cut off trees for golf event',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Diagonal moves', text: 'Add the diagonal neighbours to the breadth-first search; the leg logic is unchanged.' },
    { name: 'Weighted cells', text: 'Replace the breadth-first search with Dijkstra when cells have costs.' },
    { name: 'Targets in order', text: 'Sort by a different key before the legs; the search between targets stays the same.' },
  ],
  patterns: [
    { name: 'Order is forced', text: 'The trees must be cut in height order, so the legs are fixed once the targets are sorted.' },
    { name: 'Shortest leg', text: 'A breadth-first search gives the shortest walk on an unweighted grid.' },
    { name: 'Unreachable ends it', text: 'One unreachable target makes the whole total impossible, so the search can stop there.' },
  ],
};
