const SIMILAR = [
  { number: 112, title: "Path Sum", relation: "variation_of", pattern: "carry the remaining target down and test at leaves" },
  { number: 113, title: "Path Sum II", relation: "similar_to", pattern: "collect every root-to-leaf path that matches" },
  { number: 437, title: "Path Sum III", relation: "similar_to", pattern: "count downward paths with a running sum" },
];

const CODE = "def is_valid_sequence(root, arr):\n    def check(node, k):\n        if node is None or node.val != arr[k]:\n            return False\n        if k == len(arr) - 1:\n            return node.left is None and node.right is None\n        return check(node.left, k + 1) or check(node.right, k + 1)\n    return root is not None and check(root, 0)\n";

export const template = {
  category: "Tree",
  pattern: "Root-to-leaf path match",
  templateName: "root-leaf-sequence-dfs",
  title: "Root-to-leaf sequence check",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Ending rule", text: "At the last index the node must be a leaf, so a longer tree fails." },
    { name: "Missing child", text: "A missing child returns false before any comparison." },
    { name: "Single node", text: "A one-node tree matches a one-value array only." },
  ],
  patterns: [
    { name: "Match then descend", text: "Compare the value first, then try each child with the next index." },
    { name: "Stop early", text: "The first matching branch ends the search." },
    { name: "Leaf check", text: "Only the array end can accept, so the tree must stop there." },
  ],
};
