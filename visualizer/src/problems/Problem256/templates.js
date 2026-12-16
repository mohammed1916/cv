// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 265, title: "Paint House II", relation: 'variation_of', pattern: "k colours instead of three" },
  { number: 198, title: "House Robber", relation: 'similar_to', pattern: "neighbour constraint dynamic programming" },
  { number: 746, title: "Min Cost Climbing Stairs", relation: 'similar_to', pattern: "running cost along a line" },
]

export const template = {
  category: "DP",
  pattern: "Per-colour running cost",
  templateName: "paint-dp",
  title: "Paint house",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More colours", text: "Keep the smallest and second smallest to get k colours in linear time." },
    { name: "Rolling row", text: "Keep only the previous house row." },
  ],
  patterns: [
    { name: "Exclude same colour", text: "Each colour takes the minimum of the other columns." },
    { name: "Answer", text: "The result is the minimum of the last row." },
  ],
}
