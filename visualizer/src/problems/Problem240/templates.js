// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 74, title: "Search a 2D Matrix", relation: 'variation_of', pattern: "fully sorted matrix with binary search" },
  { number: 378, title: "Kth Smallest Element in a Sorted Matrix", relation: 'similar_to', pattern: "sorted rows and columns" },
  { number: 668, title: "Kth Smallest Number in Multiplication Table", relation: 'similar_to', pattern: "count by walking a staircase" },
]

export const template = {
  category: "Matrix",
  pattern: "Staircase search",
  templateName: "staircase-search",
  title: "Search a 2D matrix II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Start corner", text: "Bottom-left works the same with directions swapped." },
    { name: "Counting", text: "Walk the staircase to count values below a bound." },
  ],
  patterns: [
    { name: "Discard a line", text: "Each comparison removes a whole row or column." },
    { name: "Linear time", text: "At most rows plus columns steps." },
  ],
}
