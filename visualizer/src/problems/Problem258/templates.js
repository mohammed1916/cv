// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 202, title: "Happy Number", relation: 'variation_of', pattern: "repeated digit transform" },
  { number: 1945, title: "Sum of Digits of String After Convert", relation: 'similar_to', pattern: "digit sums" },
]

export const template = {
  category: "Math",
  pattern: "Digit sum loop",
  templateName: "digital-root",
  title: "Add digits",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Formula", text: "Digital root is 1 plus (n minus 1) mod 9 for positive n." },
    { name: "Loop", text: "The loop form works without any number theory." },
  ],
  patterns: [
    { name: "Stop condition", text: "Stop when the number has a single digit." },
    { name: "Zero case", text: "Handle 0 before the formula." },
  ],
}
