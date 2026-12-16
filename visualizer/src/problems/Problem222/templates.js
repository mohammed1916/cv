// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 110, title: "Balanced Binary Tree", relation: 'variation_of', pattern: "depth comparison" },
  { number: 958, title: "Check Completeness of a Binary Tree", relation: 'similar_to', pattern: "complete tree structure" },
  { number: 104, title: "Maximum Depth of Binary Tree", relation: 'similar_to', pattern: "depth walking" },
]

export const template = {
  category: "Tree",
  pattern: "Height comparison with binary search",
  templateName: "complete-tree-heights",
  title: "Count complete tree nodes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Binary search", text: "Binary search the last level by node index." },
    { name: "Recursion", text: "Compare left and right heights and recurse on one side." },
  ],
  patterns: [
    { name: "Perfect subtree", text: "Equal left and right depth means 2^h minus 1 nodes." },
    { name: "One side only", text: "Only one child needs further work each step." },
  ],
}
