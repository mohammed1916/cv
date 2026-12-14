// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def number_of_sets(n, max_distance, roads):\n    INF = float(\"inf\")\n    count = 0\n    for mask in range(1 << n):\n        dist = [[0 if i == j else INF for j in range(n)] for i in range(n)]\n        for u, v, w in roads:\n            if (mask >> u) & 1 and (mask >> v) & 1:\n                dist[u][v] = min(dist[u][v], w)\n                dist[v][u] = min(dist[v][u], w)\n        for k in range(n):\n            for i in range(n):\n                for j in range(n):\n                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])\n        open_ = [i for i in range(n) if (mask >> i) & 1]\n        if all(dist[i][j] <= max_distance for i in open_ for j in open_):\n            count += 1\n    return count\n";

export const template = {
  category: "Graph",
  pattern: "Graph + Shortest Path",
  templateName: "number-of-possible-sets-of-closing-branches",
  title: "Number of Possible Sets of Closing Branches",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Compute all-pairs distances on the full network, then test every subset of open branches for pairwise distance within maxDistance." }],
};
