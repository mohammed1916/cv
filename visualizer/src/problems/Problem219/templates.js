// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 217, title: "Contains Duplicate", relation: 'variation_of', pattern: "simplest repeat check" },
  { number: 220, title: "Contains Duplicate III", relation: 'similar_to', pattern: "adds a value difference" },
]

export const template = {
  category: "Sliding Window",
  pattern: "Last-seen index map",
  templateName: "last-index-map",
  title: "Contains duplicate II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Set window", text: "Keep a set of the last k values and drop the oldest as you move." },
    { name: "Return value", text: "Return the closest pair distance by keeping the minimum gap." },
  ],
  patterns: [
    { name: "Overwrite index", text: "Always store the newest position of a value." },
    { name: "Distance test", text: "Compare the current index with the stored one." },
  ],
}
