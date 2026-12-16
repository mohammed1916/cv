// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: target nodes after connecting trees. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2049, title: "Count Nodes With the Highest Score", relation: "similar_to", pattern: "subtree sizes from a root" },
  { number: 2581, title: "Count Number of Possible Root Nodes", relation: "similar_to", pattern: "parity over a tree walk" },
];

const CODE = "def maxTargetNodes(edges1, edges2):\n    def colour(edges):\n        n = len(edges) + 1\n        graph = [[] for _ in range(n)]\n        for a, b in edges:\n            graph[a].append(b)\n            graph[b].append(a)\n        parity = [-1] * n\n        parity[0] = 0\n        stack = [0]\n        while stack:\n            node = stack.pop()\n            for nxt in graph[node]:\n                if parity[nxt] == -1:\n                    parity[nxt] = parity[node] ^ 1\n                    stack.append(nxt)\n        return parity\n\n    p1 = colour(edges1)\n    p2 = colour(edges2)\n    zeros1 = p1.count(0)\n    ones1 = len(p1) - zeros1\n    zeros2 = p2.count(0)\n    ones2 = len(p2) - zeros2\n    bridge = max(zeros2, ones2) if ones2 else 0\n    return [(zeros1 if p1[u] == 0 else ones1) + bridge for u in range(len(p1))]\n";

export const template = {
  category: "Tree",
  pattern: "Target nodes after connecting trees",
  templateName: "target-nodes-connecting-trees",
  title: "Maximize the Number of Target Nodes After Connecting Trees II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Connection", text: "Two trees are joined by an edge." },
    { name: "Target", text: "A node is a target if its distance is at most k." },
    { name: "Maximum", text: "The answer is the largest count over the connection." },
  ],
  patterns: [
    { name: "Distance from each node", text: "Compute the nodes within k with a tree walk." },
    { name: "Best link", text: "Try each link point and keep the best." },
  ],
};
