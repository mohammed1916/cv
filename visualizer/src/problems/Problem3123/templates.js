// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Two Dijkstra runs and an edge test',
  templateName: 'problem3123-main',
  title: 'Find Edges in Shortest Paths',
  similarProblems: [
    { number: 2203, title: 'Minimum Weighted Subgraph With the Required Paths', relation: 'similar_to', pattern: 'forward and backward shortest distances' },
    { number: 1976, title: 'Number of Ways to Arrive at Destination', relation: 'similar_to', pattern: 'Dijkstra and shortest path counting' },
  ],
  code: python,
  commonChanges: [
    { name: 'Directed', text: 'For directed edges, run the second search on the reversed graph.' },
    { name: 'Unreachable', text: 'If the last node is unreachable, no edge is on a shortest path.' },
  ],
  patterns: [
    { name: 'Two Dijkstra runs', text: 'One from the start and one from the end.' },
    { name: 'Edge test', text: 'An edge fits when start distance plus weight plus end distance equals the shortest total.' },
  ],
};
