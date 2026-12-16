import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Graph",
  pattern: "Shortest path with jumps and neighbour hops",
  templateName: "minimum-cost-to-move-between-indices",
  title: "Minimum Cost to Move Between Indices",
  similarProblems: [
    { number: 743, title: "Network Delay Time", relation: "similar_to", pattern: "single-source shortest path with Dijkstra" },
    { number: 1631, title: "Path With Minimum Effort", relation: "similar_to", pattern: "cost of a move is the absolute difference of values" },
  ],
  code: python,
  commonChanges: [
    { name: "Heap Dijkstra", text: "Use a heap and only the nearest-neighbour edges for each node for a much faster solution." },
    { name: "Different hop cost", text: "Change the cost of the nearest-neighbour hop from one to the statement cost." },
    { name: "Directed jumps", text: "Allow moves only to higher values or only to the right." },
  ],
  patterns: [
    { name: "Two kinds of edge", text: "A jump costs the value gap; a hop to the nearest neighbour costs one." },
    { name: "Dijkstra per query", text: "Repeat the shortest-path search from each query start." },
  ],
};
