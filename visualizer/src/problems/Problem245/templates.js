// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 243, title: "Shortest Word Distance", relation: 'variation_of', pattern: "different words only" },
  { number: 244, title: "Shortest Word Distance II", relation: 'similar_to', pattern: "many queries" },
]

export const template = {
  category: "Array",
  pattern: "Last seen indices with a same-word case",
  templateName: "two-last-indices-same",
  title: "Shortest word distance III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Equal words", text: "Compare against the previous occurrence of the same word." },
    { name: "Many queries", text: "Precompute position lists and merge." },
  ],
  patterns: [
    { name: "Order of updates", text: "Check the match against the earlier index before overwriting it." },
    { name: "Single pass", text: "One scan with two index variables." },
  ],
}
