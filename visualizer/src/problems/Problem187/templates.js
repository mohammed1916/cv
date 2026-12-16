// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 1044, title: "Longest Duplicate Substring", relation: 'variation_of', pattern: "window hash to detect repeats" },
  { number: 438, title: "Find All Anagrams in a String", relation: 'similar_to', pattern: "fixed window moved one step at a time" },
  { number: 652, title: "Find Duplicate Subtrees", relation: 'similar_to', pattern: "serialise and hash to find repeats" },
]

export const template = {
  category: "Hash Table",
  pattern: "Fixed window with a seen set",
  templateName: "window-seen-set",
  title: "Repeated DNA sequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Window length", text: "Change the constant to look for repeats of any fixed length." },
    { name: "Encoding", text: "Replace the string slice with a 2-bit rolling number to save memory on long strands." },
  ],
  patterns: [
    { name: "Seen and added sets", text: "Keep one set for windows seen once and one for windows already reported, so each repeat is reported once." },
    { name: "Fixed window", text: "The window start is the only moving index; every window is a slice of constant length." },
  ],
}
