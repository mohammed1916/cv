// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 704, title: "Binary Search", relation: 'variation_of', pattern: "basic binary search" },
  { number: 34, title: "Find First and Last Position of Element in Sorted Array", relation: 'similar_to', pattern: "first position search" },
  { number: 374, title: "Guess Number Higher or Lower", relation: 'similar_to', pattern: "search with an oracle" },
]

export const template = {
  category: "Binary Search",
  pattern: "Lower bound search",
  templateName: "first-true-search",
  title: "First bad version",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Overflow", text: "Compute the middle as low plus half the gap." },
    { name: "Last good", text: "Search for the last true instead by changing the move." },
  ],
  patterns: [
    { name: "Keep the bad", text: "When mid is bad, keep it in the range." },
    { name: "Converge", text: "Stop when low equals high." },
  ],
}
