// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Two Dijkstra runs and an edge test',
  templateName: 'problem3123-main',
  title: 'Find Edges in Shortest Paths',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'An edge is on a shortest path when its distances from both ends add up to the shortest total.' },
  ],
  patterns: [
    { name: 'Two Dijkstra runs and an edge test', text: 'An edge is on a shortest path when its distances from both ends add up to the shortest total.' },
  ],
};
