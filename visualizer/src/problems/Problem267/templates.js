// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 266, title: "Palindrome Permutation", relation: 'variation_of', pattern: "existence check" },
  { number: 47, title: "Permutations II", relation: 'similar_to', pattern: "permutations with repeats" },
  { number: 31, title: "Next Permutation", relation: 'similar_to', pattern: "ordering of arrangements" },
]

export const template = {
  category: "Backtracking",
  pattern: "Half permutations mirrored",
  templateName: "half-permute-mirror",
  title: "Palindrome permutation II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Duplicates", text: "Use counts, not a visited array, to avoid repeated results." },
    { name: "Centre", text: "Put the odd-count letter in the middle." },
  ],
  patterns: [
    { name: "Half only", text: "Permute half the letters and reverse for the other half." },
    { name: "Count map", text: "Track the remaining count of each letter." },
  ],
}
