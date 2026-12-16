// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 113, title: "Path Sum II", relation: 'variation_of', pattern: "paths that meet a sum" },
  { number: 112, title: "Path Sum", relation: 'similar_to', pattern: "root to leaf check" },
  { number: 129, title: "Sum Root to Leaf Numbers", relation: 'similar_to', pattern: "path values combined" },
]

export const template = {
  category: "Tree",
  pattern: "DFS with a path stack",
  templateName: "dfs-path",
  title: "Binary tree paths",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Output", text: "Join with an arrow or return lists of values." },
    { name: "Iterative", text: "Use a stack of node and path pairs." },
  ],
  patterns: [
    { name: "Leaf test", text: "Record only when both children are missing." },
    { name: "Backtrack", text: "Pop the node after both children are done." },
  ],
}
