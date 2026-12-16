// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 207, title: "Course Schedule", relation: 'variation_of', pattern: "cycle detection by ordering" },
  { number: 210, title: "Course Schedule II", relation: 'similar_to', pattern: "ordering output" },
  { number: 444, title: "Sequence Reconstruction", relation: 'similar_to', pattern: "order from constraints" },
]

export const template = {
  category: "Topological Sort",
  pattern: "Build edges then Kahn",
  templateName: "derive-order-graph",
  title: "Alien dictionary",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cycle", text: "Detect cycles by comparing the output length with the node count." },
    { name: "Ties", text: "Any valid order is accepted unless a rule says otherwise." },
  ],
  patterns: [
    { name: "Adjacent words", text: "Only neighbouring words give edges." },
    { name: "Prefix trap", text: "If a longer word comes before its own prefix, the input is invalid." },
  ],
}
