// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 341, title: "Flatten Nested List Iterator", relation: 'variation_of', pattern: "iterator over nested lists" },
  { number: 281, title: "Zigzag Iterator", relation: 'similar_to', pattern: "iterator over several lists" },
  { number: 173, title: "Binary Search Tree Iterator", relation: 'similar_to', pattern: "lazy iterator state" },
]

export const template = {
  category: "Design",
  pattern: "Two-pointer iterator",
  templateName: "flat-iterator",
  title: "Flatten 2D vector",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Lazy", text: "Advance past empty rows in hasNext, not in the constructor." },
    { name: "Remove", text: "Support remove by tracking the last returned position." },
  ],
  patterns: [
    { name: "Skip empties", text: "Loop while the current row is exhausted." },
    { name: "State only", text: "Store only the two indices, no flattened copy." },
  ],
}
