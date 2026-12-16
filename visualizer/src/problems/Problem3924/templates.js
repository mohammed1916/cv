import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Graph",
  pattern: "Threshold search with 0-1 BFS",
  templateName: "approach-thresholds-with-a-0-1-search",
  title: "Minimum Threshold Path With Limited Heavy Edges",
  similarProblems: [
    { number: 1631, title: "Path With Minimum Effort", relation: "similar_to", pattern: "find the smallest bound that makes a path possible" },
    { number: 1368, title: "Minimum Cost to Make at Least One Valid Path in a Grid", relation: "similar_to", pattern: "0-1 breadth-first search with a deque" },
    { number: 778, title: "Swim in Rising Water", relation: "similar_to", pattern: "smallest threshold that connects start and end" },
  ],
  code: python,
  commonChanges: [
    { name: "Binary search the threshold", text: "Edge weights sorted, binary search the threshold instead of trying all of them in order." },
    { name: "Zero heavy edges", text: "With k = 0 this is the smallest bottleneck path." },
    { name: "Directed edges", text: "Add edges one way only to a directed graph." },
  ],
  patterns: [
    { name: "Heavy means above the threshold", text: "An edge costs 1 if its weight exceeds the threshold, otherwise 0." },
    { name: "Monotone check", text: "If a threshold works, any larger one does too, so the first one that works is the answer." },
  ],
};
