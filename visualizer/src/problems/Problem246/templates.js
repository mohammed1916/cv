// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 247, title: "Strobogrammatic Number II", relation: 'variation_of', pattern: "generate all of a length" },
  { number: 248, title: "Strobogrammatic Number III", relation: 'similar_to', pattern: "count within a range" },
  { number: 1056, title: "Confusing Number", relation: 'similar_to', pattern: "rotate then compare" },
]

export const template = {
  category: "Two Pointers",
  pattern: "Rotated pair check",
  templateName: "rotation-pairs",
  title: "Strobogrammatic number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Mapping", text: "Change the map of digits that can rotate." },
    { name: "Compare to original", text: "Build the rotated string and compare, which is simpler for short input." },
  ],
  patterns: [
    { name: "Valid pairs", text: "Only 0-0, 1-1, 8-8, 6-9 and 9-6 are allowed." },
    { name: "Middle", text: "If the length is odd, the middle must map to itself." },
  ],
}
