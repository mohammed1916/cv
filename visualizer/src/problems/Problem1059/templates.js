// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph DFS",
  pattern: "Three-state visit",
  templateName: "problem1059-three-state-visit",
  title: "All paths from source lead to destination",
  similarProblems: [
    { number: 207, title: "Course Schedule", relation: 'similar_to', pattern: "detect cycles with visit states" },
    { number: 802, title: "Find Eventual Safe States", relation: 'similar_to', pattern: "safe nodes lead only to safe nodes" },
  ],
  code: python,
  commonChanges: [
    { name: "Cycle check", text: "Mark nodes in progress to detect a back edge." },
    { name: "Dead ends", text: "A node with no outgoing edges must be the destination." },
  ],
  patterns: [
    { name: "Memoized DFS", text: "Cache the answer for each node after its search." },
    { name: "Three colors", text: "Unvisited, in progress and done states keep the search linear." },
  ],
};
