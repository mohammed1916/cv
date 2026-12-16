const SIMILAR = [
  { number: 872, title: "Leaf-Similar Trees", relation: "similar_to", pattern: "walk the tree and compare simple per-node properties" },
  { number: 199, title: "Binary Tree Right Side View", relation: "similar_to", pattern: "visit nodes level by level while tracking one property" },
  { number: 104, title: "Maximum Depth of Binary Tree", relation: "similar_to", pattern: "a single traversal that reads each node once" },
];

const CODE = "def find_lonely_nodes(tree):\n    result = []\n    queue = [root_of(tree)]\n    while queue:\n        node = queue.pop(0)\n        kids = [c for c in (node.left, node.right) if c is not None]\n        if len(kids) == 1:\n            result.append(kids[0].val)\n        queue.extend(kids)\n    return result\n";

export const template = {
  category: "Tree",
  pattern: "Only-child scan",
  templateName: "only-child-bfs",
  title: "Find all lonely nodes",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Child count", text: "Count children per node; only exactly one child matters." },
    { name: "Traversal order", text: "Any order works because each node is judged on its own." },
    { name: "Empty tree", text: "No node means an empty result." },
  ],
  patterns: [
    { name: "Local test", text: "Each node is decided by its own children only." },
    { name: "Single pass", text: "One visit per node is enough." },
    { name: "Level order", text: "A queue gives the same answer as depth-first order." },
  ],
};
