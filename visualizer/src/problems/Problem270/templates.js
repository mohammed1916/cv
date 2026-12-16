// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 272, title: "Closest Binary Search Tree Value II", relation: 'variation_of', pattern: "k closest values" },
  { number: 700, title: "Search in a Binary Search Tree", relation: 'similar_to', pattern: "walking by comparison" },
  { number: 230, title: "Kth Smallest Element in a BST", relation: 'similar_to', pattern: "using BST order" },
]

export const template = {
  category: "Tree",
  pattern: "BST descent",
  templateName: "bst-closest-descent",
  title: "Closest BST value",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Floor and ceiling", text: "Find the predecessor and successor separately." },
    { name: "Iterative", text: "The walk needs no recursion." },
  ],
  patterns: [
    { name: "Compare and go", text: "Move toward the target and update the best on each node." },
    { name: "One path", text: "Only one root-to-leaf path is visited." },
  ],
}
