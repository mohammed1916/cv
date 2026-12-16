// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 243, title: "Shortest Word Distance", relation: 'variation_of', pattern: "single query version" },
  { number: 245, title: "Shortest Word Distance III", relation: 'similar_to', pattern: "words may match" },
]

export const template = {
  category: "Design",
  pattern: "Position lists and two pointers",
  templateName: "position-lists-merge",
  title: "Shortest word distance II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Preprocess", text: "Build a map from word to sorted indices once." },
    { name: "Query", text: "Merge two sorted lists to find the nearest pair." },
  ],
  patterns: [
    { name: "Hash of lists", text: "Store positions per word." },
    { name: "Two pointers", text: "Advance the pointer with the smaller index." },
  ],
}
