// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count good nodes with the subtree. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1448, title: "Count Good Nodes in Binary Tree", relation: "variation_of", pattern: "carry a bound down the tree" },
  { number: 104, title: "Maximum Depth of Binary Tree", relation: "similar_to", pattern: "subtree results combined upward" },
];

const CODE = "def countGoodNodes(edges):\n    n = len(edges) + 1\n";

export const template = {
  category: "Tree",
  pattern: "Count good nodes with the subtree",
  templateName: "good-nodes-subtree",
  title: "Count the Number of Good Nodes",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Good node", text: "A node is good when its children's subtrees match the rule." },
    { name: "Subtree", text: "Each subtree result is summarised." },
    { name: "Root", text: "The root is checked too." },
  ],
  patterns: [
    { name: "Post-order walk", text: "Combine subtree results from the children." },
    { name: "Count on return", text: "Count a node when its subtree is good." },
  ],
};
