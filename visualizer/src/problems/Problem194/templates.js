// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 867, title: "Transpose Matrix", relation: 'variation_of', pattern: "same idea on a numeric matrix" },
  { number: 48, title: "Rotate Image", relation: 'similar_to', pattern: "transpose then reverse rows" },
]

export const template = {
  category: "Matrix",
  pattern: "Transpose by columns",
  templateName: "column-gather",
  title: "Transpose file",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Separator", text: "Change the split and join character for tabs or commas." },
    { name: "Ragged rows", text: "If rows may differ in length, skip missing cells instead of assuming one width." },
  ],
  patterns: [
    { name: "Split rows", text: "Split each line into fields first so columns can be indexed." },
    { name: "Column loop", text: "The outer loop is the column and the inner loop is the row." },
  ],
}
