// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: shortest path on a letter graph. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 743, title: "Network Delay Time", relation: "similar_to", pattern: "shortest paths with weights" },
  { number: 787, title: "Cheapest Flights Within K Stops", relation: "similar_to", pattern: "weighted shortest path" },
];

const CODE = "def minimum_cost(source, target, original, changed, cost):\n    INF = float('inf')\n    dist = [[0 if i == j else INF for j in range(26)] for i in range(26)]\n    for o, c, w in zip(original, changed, cost):\n        a, b = ord(o) - 97, ord(c) - 97\n        dist[a][b] = min(dist[a][b], w)\n    for k in range(26):\n        for i in range(26):\n            for j in range(26):\n                if dist[i][k] + dist[k][j] < dist[i][j]:\n                    dist[i][j] = dist[i][k] + dist[k][j]\n    total = 0\n    for s, t in zip(source, target):\n        total += dist[ord(s) - 97][ord(t) - 97]\n    return -1 if total == INF else total\n";

export const template = {
  category: "Graph",
  pattern: "Shortest path on a letter graph",
  templateName: "shortest-letter-graph",
  title: "Minimum Cost to Convert String I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Letter edges", text: "Each change between letters has a cost." },
    { name: "Path", text: "The total cost of a sequence of changes is summed." },
    { name: "Impossible", text: "If no path exists, the answer is -1." },
  ],
  patterns: [
    { name: "All pairs", text: "Compute the cheapest cost between every pair of letters." },
    { name: "Sum per position", text: "Cost adds over each position." },
  ],
};
