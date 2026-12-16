// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: post-order found flags. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: "variation_of", pattern: "post-order walk that returns the split node" },
  { number: 235, title: "Lowest Common Ancestor of a BST", relation: "similar_to", pattern: "use order to pick the side" },
  { number: 1650, title: "Lowest Common Ancestor of a Binary Tree III", relation: "variation_of", pattern: "climb parent pointers to the split" },
];

const CODE = "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef lowest_common_ancestor(root, p, q):\n    found = {\"p\": False, \"q\": False}\n\n    def visit(node):\n        if node is None:\n            return None\n        left = visit(node.left)\n        right = visit(node.right)\n        if node.val == p:\n            found[\"p\"] = True\n        if node.val == q:\n            found[\"q\"] = True\n        if node.val == p or node.val == q:\n            return node\n        if left is not None and right is not None:\n            return node\n        return left if left is not None else right\n\n    result = visit(root)\n    if found[\"p\"] and found[\"q\"]:\n        return result\n    return None\n";

export const template = {
  category: "Tree",
  pattern: "Post-order found flags",
  templateName: "post-order-found-flags",
  title: "Lowest Common Ancestor of a Binary Tree II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Missing target", text: "If one target is absent, the answer is null even if the other is present." },
    { name: "Node is a target", text: "A node equal to p or q reports that it was found." },
    { name: "Both sides", text: "A node with a target on each side is the answer." },
  ],
  patterns: [
    { name: "Post-order", text: "Read both children before deciding about the node." },
    { name: "Two flags", text: "Track found p and found q separately." },
    { name: "Return up", text: "Pass the found node upward when only one side has it." },
  ],
};
