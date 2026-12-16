// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 743, title: "Network Delay Time", relation: "similar_to", pattern: "Dijkstra from one source" },
  { number: 1976, title: "Number of Ways to Arrive at Destination", relation: "similar_to", pattern: "count shortest paths with a DP over sorted nodes" },
];

const CODE = "def count_restricted(n, edges):\n    dist = dijkstra(n, edges, source=n)   # distance to node n\n    order = sorted(range(1, n + 1), key=lambda v: dist[v])\n    ways = [0] * (n + 1)\n    ways[n] = 1\n    for v in order:\n        for u, w in adj[v]:\n            if dist[v] > dist[u]:       # only move to a closer node\n                ways[v] = (ways[v] + ways[u]) % MOD\n    return ways[1]\n";

export const template = {
  category: "Graph",
  pattern: "Shortest distances then count paths",
  templateName: "dijkstra-count-restricted",
  title: "Number of Restricted Paths From First to Last Node",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Distance rule", text: "A restricted step must go to a node with a smaller distance to the end." },
    { name: "Edge weights", text: "Weights decide distance, not the number of edges." },
    { name: "Modulus", text: "Counts are kept mod 1e9+7." },
  ],
  patterns: [
    { name: "Distance first", text: "Compute distances before counting." },
    { name: "Process in order", text: "Sorting by distance makes each count depend on finished nodes." },
    { name: "Accumulate", text: "Each node sums the counts of its valid neighbours." },
  ],
};
