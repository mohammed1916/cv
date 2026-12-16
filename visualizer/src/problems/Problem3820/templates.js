// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: distances from root to nodes. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1376, title: "Time Needed to Inform All Employees", relation: "similar_to", pattern: "walk down a tree" },
  { number: 863, title: "All Nodes Distance K in Binary Tree", relation: "similar_to", pattern: "distances in a tree" },
];

const CODE = "from collections import deque\n\ndef pythagorean_nodes(n, edges, x, y, z):\n    adj = [[] for _ in range(n)]\n    for a, b in edges:\n        adj[a].append(b)\n        adj[b].append(a)\n\n    def distances(source):\n        dist = [-1] * n\n        dist[source] = 0\n        queue = deque([source])\n        while queue:\n            v = queue.popleft()\n            for w in adj[v]:\n                if dist[w] < 0:\n                    dist[w] = dist[v] + 1\n                    queue.append(w)\n        return dist\n\n    dx, dy, dz = distances(x), distances(y), distances(z)\n    count = 0\n    for u in range(n):\n        a, b, c = sorted((dx[u], dy[u], dz[u]))\n        if a * a + b * b == c * c:\n            count += 1\n    return count\n";

export const template = {
  category: "Tree",
  pattern: "Distances from root to nodes",
  templateName: "tree-distance-nodes",
  title: "Pythagorean Distance Nodes in a Tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Distance", text: "Distance is the length of the path between nodes." },
    { name: "Pythagorean", text: "A node counts when distances fit a right triangle." },
    { name: "Count", text: "Count nodes meeting the rule." },
  ],
  patterns: [
    { name: "Walk the tree", text: "Compute distances once from the root." },
    { name: "Check the rule", text: "Test each candidate triple." },
  ],
};
