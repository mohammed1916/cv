// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 49, title: "Group Anagrams", relation: 'variation_of', pattern: "group by a canonical key" },
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "comparing two strings" },
]

export const template = {
  category: "Hash Table",
  pattern: "Canonical key grouping",
  templateName: "shift-key-groups",
  title: "Group shifted strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Key", text: "Shift every word so its first letter is a and use that string as the key." },
    { name: "Wrap", text: "Use modulo 26 so z to a counts as one step." },
  ],
  patterns: [
    { name: "Difference key", text: "Words in one group share the same differences." },
    { name: "Dictionary of lists", text: "Append each word to the list of its key." },
  ],
}
