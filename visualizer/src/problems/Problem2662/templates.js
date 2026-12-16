// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra on a weighted graph' },
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'shortest path on a grid with a cost rule' },
];

export const template = {
  category: 'Graph',
  pattern: 'Dijkstra over special points',
  templateName: 'approach-dijkstra-over-special-points',
  title: 'Minimum Cost of a Path With Special Roads',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Two-way roads', text: 'Make each special road available in both directions.' },
    { name: 'Different metric', text: 'Using straight-line cost replaces the Manhattan walks.' },
  ],
  patterns: [
    { name: 'Points as nodes', text: 'Treat the start, target and road endpoints as nodes.' },
    { name: 'Walk or ride', text: 'From each node either walk by Manhattan distance or take a road.' },
  ],
};
