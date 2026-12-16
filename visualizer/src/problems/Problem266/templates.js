// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 409, title: "Longest Palindrome", relation: 'variation_of', pattern: "build from letter counts" },
  { number: 267, title: "Palindrome Permutation II", relation: 'similar_to', pattern: "generate the palindromes" },
  { number: 5, title: "Longest Palindromic Substring", relation: 'similar_to', pattern: "palindrome reasoning" },
]

export const template = {
  category: "Hash Table",
  pattern: "Odd-count check",
  templateName: "odd-count-set",
  title: "Palindrome permutation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Set toggle", text: "Toggle each letter in a set and check the set size at the end." },
    { name: "Case", text: "Normalise case or filter characters before counting." },
  ],
  patterns: [
    { name: "Pairs plus one", text: "Palindromes use letter pairs and at most one single centre." },
    { name: "Count parity", text: "Only the parity of each count matters." },
  ],
}
