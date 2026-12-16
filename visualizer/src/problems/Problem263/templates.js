// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 264, title: "Ugly Number II", relation: 'variation_of', pattern: "generate ugly numbers in order" },
  { number: 313, title: "Super Ugly Number", relation: 'similar_to', pattern: "more primes" },
  { number: 202, title: "Happy Number", relation: 'similar_to', pattern: "number transform loop" },
]

export const template = {
  category: "Math",
  pattern: "Divide out factors",
  templateName: "divide-factors",
  title: "Ugly number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Prime set", text: "Change the list of allowed primes." },
    { name: "Order", text: "Divide by each prime until it no longer divides." },
  ],
  patterns: [
    { name: "Loop per prime", text: "Repeat division while the remainder is zero." },
    { name: "Final check", text: "The number is ugly only if it ends at one." },
  ],
}
