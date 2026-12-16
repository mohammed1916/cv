// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 270, title: "Closest Binary Search Tree Value", relation: 'variation_of', pattern: "one closest value" },
  { number: 658, title: "Find K Closest Elements", relation: 'similar_to', pattern: "k closest in a sorted list" },
  { number: 230, title: "Kth Smallest Element in a BST", relation: 'similar_to', pattern: "in-order traversal" },
]

export const template = {
  category: "Tree",
  pattern: "In-order window",
  templateName: "inorder-k-window",
  title: "Closest BST values II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Heap", text: "A max-heap of size k over all nodes is simpler but slower." },
    { name: "Two stacks", text: "Predecessor and successor stacks give a log h solution." },
  ],
  patterns: [
    { name: "Sorted order", text: "In-order traversal visits values in order." },
    { name: "Drop the farther end", text: "Remove the end that is farther from the target." },
  ],
}
