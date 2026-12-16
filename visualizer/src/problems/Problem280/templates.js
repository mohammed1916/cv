// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 324, title: "Wiggle Sort II", relation: 'variation_of', pattern: "strict zigzag with sorting" },
  { number: 75, title: "Sort Colors", relation: 'similar_to', pattern: "in-place reordering" },
  { number: 922, title: "Sort Array By Parity II", relation: 'similar_to', pattern: "alternating positions" },
]

export const template = {
  category: "Sorting",
  pattern: "Local swaps",
  templateName: "zigzag-swaps",
  title: "Wiggle sort",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Strict", text: "Strict inequalities with duplicates need a sort and interleave." },
    { name: "Start", text: "Swap the parity rule to start with a high value." },
  ],
  patterns: [
    { name: "Parity rule", text: "Even positions are lows and odd positions are highs." },
    { name: "Single pass", text: "Each pair is fixed once." },
  ],
}
