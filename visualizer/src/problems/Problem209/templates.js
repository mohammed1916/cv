// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 76, title: "Minimum Window Substring", relation: 'variation_of', pattern: "shrink while the window is valid" },
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "subarray sums with prefix ideas" },
  { number: 862, title: "Shortest Subarray with Sum at Least K", relation: 'similar_to', pattern: "same goal with negatives" },
]

export const template = {
  category: "Sliding Window",
  pattern: "Variable window on positives",
  templateName: "shrink-while-valid",
  title: "Minimum size subarray sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Negatives", text: "Negative numbers break shrinking; use prefix sums with a monotonic deque." },
    { name: "Binary search", text: "Prefix sums plus binary search gives an n log n alternative." },
  ],
  patterns: [
    { name: "Expand then shrink", text: "Each index enters and leaves the window once." },
    { name: "Record on valid", text: "Update the best length every time the sum reaches the target." },
  ],
}
