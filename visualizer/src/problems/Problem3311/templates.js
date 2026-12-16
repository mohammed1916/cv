// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 785, title: "Is Graph Bipartite?", relation: "similar_to", pattern: "two-colour a graph with BFS" },
  { number: 200, title: "Number of Islands", relation: "general_pattern", pattern: "walk a grid with a queue" },
];

const CODE = "def build_grid(n, edges):\n    adj = build(edges)\n    colour = {0: 0}\n    queue = deque([0])\n    while queue:\n        v = queue.popleft()\n        for u in adj[v]:\n            if u not in colour:\n                colour[u] = 1 - colour[v]\n                queue.append(u)\n    return colour\n";

export const template = {
  category: "Graph",
  pattern: "Bipartite check for a grid layout",
  templateName: "bipartite-layout-check",
  title: "Construct 2D Grid Matching Graph Layout",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two sides", text: "A grid layout splits nodes into two colours." },
    { name: "Neighbour", text: "Adjacent nodes take opposite colours." },
    { name: "Clash", text: "A clash means no grid works." },
  ],
  patterns: [
    { name: "Breadth first", text: "Colour by distance." },
    { name: "Alternate", text: "Each step flips the colour." },
    { name: "Conflict check", text: "Stop when a conflict appears." },
  ],
};
