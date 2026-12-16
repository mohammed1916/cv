import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 2290, title: 'Minimum Obstacle Removal to Reach Corner', relation: 'similar_to', pattern: 'shortest path where cell cost decides the order' },
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'Dijkstra over a grid' },
  { number: 778, title: 'Swim in Rising Water', relation: 'similar_to', pattern: 'arrive at a cell only after it opens' },
];

export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-time-to-visit-a-cell-in-a-grid",
  title: "Minimum Time to Visit a Cell In a Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different open times', text: 'Another opening rule changes the wait before a cell can be entered.' },
    { name: 'Start blocked', text: 'If no first move is possible, return the not-reachable result.' },
  ],
  patterns: [
    { name: 'Dijkstra on time', text: 'Visit the cell with the earliest arrival time first.' },
    { name: 'Parity wait', text: 'When a cell opens late, bounce back and forth until the parity fits.' },
  ],
};
