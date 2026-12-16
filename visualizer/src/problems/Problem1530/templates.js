const SIMILAR = [
  { number: 1080, title: "Insufficient Nodes in Root-to-Leaf Paths", relation: "similar_to", pattern: "carry depth information up from the leaves" },
  { number: 124, title: "Binary Tree Maximum Path Sum", relation: "similar_to", pattern: "each subtree returns a summary to its parent" },
  { number: 687, title: "Longest Univalue Path", relation: "similar_to", pattern: "return per-subtree values and combine at the node" },
];

const CODE = "def good_pairs(root, distance):\n    total = 0\n    def walk(node):\n        nonlocal total\n        if node is None:\n            return []\n        if node.left is None and node.right is None:\n            return [1]\n        left = [d + 1 for d in walk(node.left)]\n        right = [d + 1 for d in walk(node.right)]\n        for a in left:\n            for b in right:\n                if a + b <= distance:\n                    total += 1\n        return left + right\n    walk(root)\n    return total\n";

export const template = {
  category: "Math",
  pattern: "Depth counts per subtree",
  templateName: "leaf-depth-pairs",
  title: "Count good leaf pairs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Distance bound", text: "Pairs count only when the two leaf depths add up to at most the limit." },
    { name: "Single leaf", text: "A tree with one leaf has no pairs." },
    { name: "Unordered pairs", text: "Each pair is counted once, from the subtree where they meet." },
  ],
  patterns: [
    { name: "Depth arrays", text: "Each subtree returns how many leaves sit at each depth." },
    { name: "Combine at the node", text: "Pair counts are formed where left and right subtrees meet." },
    { name: "Shift by one", text: "Moving up one level adds one to every depth." },
  ],
};
