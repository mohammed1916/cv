const SIMILAR = [
  { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: "similar_to", pattern: "walk parent links upward from a node" },
  { number: 865, title: "Smallest Subtree with all the Deepest Nodes", relation: "similar_to", pattern: "reshape the subtree using parent links" },
  { number: 1028, title: "Recover a Tree From Preorder Traversal", relation: "similar_to", pattern: "rebuild parent-child links during traversal" },
];

const CODE = "def reroot(leaf):\n    child, node = None, leaf\n    while node is not None:\n        parent = node.parent\n        kept = [k for k in (node.left, node.right) if k is not None and k is not child]\n        if parent is not None:\n            kept.append(parent)\n            parent.parent = node\n        node.left = kept[0] if len(kept) > 0 else None\n        node.right = kept[1] if len(kept) > 1 else None\n        child, node = node, parent\n    leaf.parent = None\n    return leaf\n";

export const template = {
  category: "Tree",
  pattern: "Reverse parent links",
  templateName: "reverse-parent-chain",
  title: "Change the root of a binary tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Path reversal", text: "Only the chain from the leaf to the old root reverses." },
    { name: "Off-path children", text: "Children off the path stay attached to their parent." },
    { name: "Leaf is root", text: "A leaf that is already the root changes nothing." },
  ],
  patterns: [
    { name: "Walk up", text: "Move from the leaf through each parent once." },
    { name: "Swap links", text: "Each step flips one parent-child pair." },
    { name: "Detach then attach", text: "Remove the path child first, then link the old parent under the node." },
  ],
};
