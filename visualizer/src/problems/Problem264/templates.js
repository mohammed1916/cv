// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 263, title: "Ugly Number", relation: 'variation_of', pattern: "single number check" },
  { number: 313, title: "Super Ugly Number", relation: 'similar_to', pattern: "more primes" },
  { number: 1201, title: "Ugly Number III", relation: 'similar_to', pattern: "counting ugly numbers" },
]

export const template = {
  category: "DP",
  pattern: "Three pointers merge",
  templateName: "three-pointer-merge",
  title: "Ugly number II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Primes", text: "Add more pointers for more primes." },
    { name: "Heap", text: "A min-heap with a seen set is an alternative." },
  ],
  patterns: [
    { name: "Merge three streams", text: "Multiples of 2, 3 and 5 are merged in order." },
    { name: "Skip duplicates", text: "Advance every pointer that produced the minimum." },
  ],
}
