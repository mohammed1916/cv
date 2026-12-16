// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 993, title: "Cousins in Binary Tree", relation: "similar_to", pattern: "compare the level and parent of nodes" },
  { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "walk level by level" },
];

const CODE = "def replace_values(root):\n    root.val = 0\n    level = [root]\n    while level:\n        nxt = [c for n in level for c in (n.left, n.right) if c]\n        total = sum(c.val for c in nxt)      # all nodes one level down\n        for n in level:\n            kids = [c for c in (n.left, n.right) if c]\n            sibling = sum(c.val for c in kids)\n            for c in kids:\n                c.val = total - sibling      # drop the siblings from the total\n        level = nxt\n    return root\n";

export const template = {
  category: "Tree",
  pattern: "Level sums and sibling sums",
  templateName: "level-sum-sibling",
  title: "Cousins in Binary Tree II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Cousins", text: "Cousins are nodes at the same depth with different parents." },
    { name: "Sibling total", text: "Siblings share one parent, so their sum is removed." },
    { name: "Level", text: "Each level is updated from the one above." },
  ],
  patterns: [
    { name: "Level order", text: "Process the tree one depth at a time." },
    { name: "Sibling grouping", text: "Group children by parent." },
    { name: "Previous level", text: "Use the earlier level total." },
  ],
};
