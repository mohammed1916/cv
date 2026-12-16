// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 543, title: "Diameter of Binary Tree", relation: "similar_to", pattern: "combine the two deepest child values" },
  { number: 124, title: "Binary Tree Maximum Path Sum", relation: "general_pattern", pattern: "post-order combine of child results" },
];

const CODE = "def time_to_mark(edges):\n    adj = build(edges)\n    best = [0] * n\n    for v in post_order(adj, root=0):\n        best[v] = max((best[c] + weight(c, v) for c in children(v)), default=0)\n    return best\n";

export const template = {
  category: "Tree",
  pattern: "Rerooting for maximum path time",
  templateName: "tree-rerooting-times",
  title: "Time Taken to Mark All Nodes",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Edge time", text: "Each edge adds time to the walk." },
    { name: "Subtree", text: "A node waits for its deepest child." },
    { name: "All nodes", text: "Each node needs its own answer." },
  ],
  patterns: [
    { name: "Post-order", text: "Finish children before the parent." },
    { name: "Rerooting", text: "A second pass moves the answer up." },
    { name: "Deepest child", text: "Keep the longest branch." },
  ],
};
