// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 572, title: "Subtree of Another Tree", relation: 'variation_of', pattern: "comparing subtrees" },
  { number: 98, title: "Validate Binary Search Tree", relation: 'similar_to', pattern: "subtree property from children" },
  { number: 687, title: "Longest Univalue Path", relation: 'similar_to', pattern: "same value along a tree" },
]

export const template = {
  category: "Tree",
  pattern: "Post-order with a boolean result",
  templateName: "postorder-univalue",
  title: "Count univalue subtrees",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count", text: "Count when the node qualifies instead of returning only a boolean." },
    { name: "Longest", text: "Return length instead of a flag for the longest path variant." },
  ],
  patterns: [
    { name: "Children first", text: "The node answer depends on both child answers." },
    { name: "Null child", text: "A missing child is treated as univalue." },
  ],
}
