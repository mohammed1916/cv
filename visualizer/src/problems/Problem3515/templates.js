// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 743, title: "Network Delay Time", relation: "similar_to", pattern: "Dijkstra with a heap" },
  { number: 1334, title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", relation: "general_pattern", pattern: "distances from every node" },
];

const CODE = "def tree_distances(n, edges, queries):\n    adj = build(edges)\n    dist = [dijkstra(adj, s) for s in range(n)]\n    return [dist[u][v] for u, v in queries]\n";

export const template = {
  category: "Shortest Path",
  pattern: "Shortest path on a weighted tree",
  templateName: "tree-shortest-path",
  title: "Shortest Path in a Weighted Tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Weights", text: "Each edge has a cost." },
    { name: "Tree", text: "There is one path between two nodes." },
    { name: "Query", text: "Each query asks one distance." },
  ],
  patterns: [
    { name: "Dijkstra", text: "Heap-based shortest paths." },
    { name: "Precompute", text: "Store distances from each source." },
    { name: "Single path", text: "A tree gives one route." },
  ],
};
