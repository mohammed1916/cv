// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 246, title: "Strobogrammatic Number", relation: 'variation_of', pattern: "the check version" },
  { number: 247, title: "Strobogrammatic Number II", relation: 'similar_to', pattern: "generation by length" },
  { number: 902, title: "Numbers At Most N Given Digit Set", relation: 'similar_to', pattern: "counting numbers under a bound" },
]

export const template = {
  category: "Recursion",
  pattern: "Generate by length, filter by bounds",
  templateName: "generate-then-filter",
  title: "Strobogrammatic number III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Bounds", text: "Compare as strings when lengths are equal." },
    { name: "Counting only", text: "A count by length is possible without generating strings." },
  ],
  patterns: [
    { name: "Length filter", text: "Only the shortest and longest lengths need bound checks." },
    { name: "Reuse", text: "Use the wrapping generator from the previous problem." },
  ],
}
