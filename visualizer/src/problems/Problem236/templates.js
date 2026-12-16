// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 235, title: "Lowest Common Ancestor of a Binary Search Tree", relation: 'variation_of', pattern: "uses order to skip a side" },
  { number: 1650, title: "Lowest Common Ancestor of a Binary Tree III", relation: 'similar_to', pattern: "uses parent pointers" },
  { number: 1123, title: "Lowest Common Ancestor of Deepest Leaves", relation: 'similar_to', pattern: "LCA by depth" },
]

export const template = {
  category: "Tree",
  pattern: "Post-order search",
  templateName: "lca-recursion",
  title: "Lowest common ancestor of a binary tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "With parents", text: "Walk both nodes upward until they meet." },
    { name: "Missing node", text: "Count found targets if p or q may be absent." },
  ],
  patterns: [
    { name: "Both sides", text: "If left and right both return a node, the current node is the answer." },
    { name: "Base case", text: "Return the node when it is null or equals p or q." },
  ],
}
