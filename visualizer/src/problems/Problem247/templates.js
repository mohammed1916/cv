// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 246, title: "Strobogrammatic Number", relation: 'variation_of', pattern: "the check version" },
  { number: 248, title: "Strobogrammatic Number III", relation: 'similar_to', pattern: "count in a range" },
  { number: 22, title: "Generate Parentheses", relation: 'similar_to', pattern: "build strings recursively" },
]

export const template = {
  category: "Recursion",
  pattern: "Wrap pairs around smaller answers",
  templateName: "wrap-pairs",
  title: "Strobogrammatic number II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Length", text: "Base cases are length zero and length one." },
    { name: "Leading zero", text: "Skip the zero pair on the outermost layer." },
  ],
  patterns: [
    { name: "Inside-out", text: "Solve n minus two, then wrap each result." },
    { name: "Base cases", text: "Length 0 gives an empty string; length 1 gives 0, 1, 8." },
  ],
}
