// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1490, title: "Clone N-ary Tree", relation: "similar_to", pattern: "copy a tree node by node with a recursive walk" },
  { number: 589, title: "N-ary Tree Preorder Traversal", relation: "similar_to", pattern: "visit children in order with a depth-first walk" },
];

const CODE = "def move_subtree(root, p, q):\n    parent = find_parent(root, p)     # DFS to find p's parent\n    node_p = find(root, p)\n    node_q = find(root, q)\n    if is_ancestor(node_p, q):        # q lies under p: move q first\n        return rebuild_with_q_under_root(root, q)\n    parent.children.remove(node_p)\n    node_q.children.append(node_p)\n    return root\n";

export const template = {
  category: "Tree",
  pattern: "Clone with a path search",
  templateName: "tree-clone-path-move",
  title: "Move Sub-Tree of N-Ary Tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Which node moves", text: "Only the subtree at p is detached and attached under q." },
    { name: "Ancestor check", text: "If q is inside p, the simple move would create a cycle, so a special case is needed." },
    { name: "Root handling", text: "A root has no parent, so its move needs a different rule." },
  ],
  patterns: [
    { name: "Search then edit", text: "Find the nodes first, then change the child lists." },
    { name: "Cycle guard", text: "Before attaching, confirm the target is not inside the moved subtree." },
    { name: "Parent pointers", text: "Keeping a parent map makes the removal step direct." },
  ],
};
