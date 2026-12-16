// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Start with roads from each city to the next, then after each added road report the shortest distance from city zero to the last city.

const SIMILAR = [
  { number: 743, title: "Network Delay Time", relation: "similar_to", pattern: "shortest path over weighted edges" },
  { number: 1334, title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", relation: "similar_to", pattern: "shortest paths over a graph" },
  { number: 787, title: "Cheapest Flights Within K Stops", relation: "general_pattern", pattern: "a bounded shortest path" },
];

const CODE = `from collections import deque

def shortest_after_queries(n, queries):
    adj = [[i + 1] for i in range(n - 1)] + [[]]
    answer = []
    for u, v in queries:
        adj[u].append(v)
        dist = [-1] * n
        dist[0] = 0
        q = deque([0])
        while q:
            x = q.popleft()
            for y in adj[x]:
                if dist[y] < 0:
                    dist[y] = dist[x] + 1
                    q.append(y)
        answer.append(dist[n - 1])
    return answer
`;

export const template = {
  category: "Graph",
  pattern: "Shortest path after each added edge",
  templateName: "shortest-after-added-edges",
  title: "Shortest distance after road addition queries",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Weights", text: "Use Dijkstra when roads have different lengths." },
    { name: "Edge rule", text: "Skip a duplicate road when it does not shorten the path." },
    { name: "Output", text: "Return the path when asked." },
  ],
  patterns: [
    { name: "Breadth first", text: "Unit steps make breadth-first search exact." },
    { name: "Re-run per query", text: "Each added road updates the answer by a new search." },
    { name: "Chain start", text: "The first roads form a simple chain." },
  ],
};
