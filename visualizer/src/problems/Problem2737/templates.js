import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Graph",
  pattern: "Graph approach",
  templateName: "find-the-closest-marked-node",
  title: "Find the Closest Marked Node",
  similarProblems: [
    { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra from one source over weighted edges' },
    { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'shortest path stopped at the target' },
  ],
  code: python,
  commonChanges: [
    { name: 'Unmarked start', text: 'If the start is itself marked, the answer is zero before any edge is relaxed.' },
    { name: 'Reverse search', text: 'For many sources and one target set, run Dijkstra from the targets on the reversed graph.' },
  ],
  patterns: [{ name: "Find the Closest Marked Node", text: "Run Dijkstra from the start vertex and stop at the first marked vertex that settles; its distance is the closest marked cost." }],
};
