// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 290, title: "Word Pattern", relation: 'variation_of', pattern: "same bijection over words" },
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "comparing two strings by counts" },
  { number: 890, title: "Find and Replace Pattern", relation: 'similar_to', pattern: "pattern matching with a bijection" },
]

export const template = {
  category: "Hash Table",
  pattern: "Two-way mapping",
  templateName: "bijection-maps",
  title: "Isomorphic strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Elements", text: "Map words or numbers instead of letters." },
    { name: "Normal form", text: "Replace each string by first-seen indices and compare the two results." },
  ],
  patterns: [
    { name: "Both directions", text: "Check s to t and t to s so no two letters share a target." },
    { name: "One pass", text: "Fail at the first conflicting index." },
  ],
}
