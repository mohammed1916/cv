// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 244, title: "Shortest Word Distance II", relation: 'variation_of', pattern: "many queries with stored positions" },
  { number: 245, title: "Shortest Word Distance III", relation: 'similar_to', pattern: "words may be equal" },
]

export const template = {
  category: "Array",
  pattern: "Last seen indices",
  templateName: "two-last-indices",
  title: "Shortest word distance",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Many queries", text: "Store sorted positions per word and merge them with two pointers." },
    { name: "Same word", text: "Keep only the previous index when both words are equal." },
  ],
  patterns: [
    { name: "Single pass", text: "Update on each match using the other word last index." },
    { name: "Absolute gap", text: "Take the absolute difference of the two indices." },
  ],
}
