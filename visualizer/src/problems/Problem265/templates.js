// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 256, title: "Paint House", relation: 'variation_of', pattern: "three colours" },
  { number: 276, title: "Paint Fence", relation: 'similar_to', pattern: "counting colourings" },
  { number: 198, title: "House Robber", relation: 'similar_to', pattern: "neighbour constraint" },
]

export const template = {
  category: "DP",
  pattern: "Two smallest per row",
  templateName: "paint-k-colours",
  title: "Paint house II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Colours", text: "k colours need the two smallest instead of scanning all colours." },
    { name: "Space", text: "Keep only the last row of totals." },
  ],
  patterns: [
    { name: "Min and second min", text: "Store both along with the index of the min." },
    { name: "Single colour", text: "One colour only works for one house." },
  ],
}
