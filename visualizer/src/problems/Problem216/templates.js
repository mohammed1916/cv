// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 39, title: "Combination Sum", relation: 'variation_of', pattern: "build sums with a candidate list" },
  { number: 77, title: "Combinations", relation: 'similar_to', pattern: "choose k values in order" },
  { number: 40, title: "Combination Sum II", relation: 'similar_to', pattern: "skip repeats while backtracking" },
]

export const template = {
  category: "Backtracking",
  pattern: "Choose, recurse, undo",
  templateName: "combination-backtrack",
  title: "Combination sum with fixed size",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Reuse", text: "Allow a digit again by recursing with the same start index." },
    { name: "Pruning", text: "Stop when the remaining sum is smaller than the next digit." },
  ],
  patterns: [
    { name: "Start index", text: "Pass the next allowed digit so sets are not repeated in other orders." },
    { name: "Path copy", text: "Copy the path when it is complete." },
  ],
}
