// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 256, title: "Paint House", relation: 'variation_of', pattern: "colouring with a neighbour rule" },
  { number: 198, title: "House Robber", relation: 'similar_to', pattern: "line dynamic programming" },
  { number: 70, title: "Climbing Stairs", relation: 'similar_to', pattern: "two-term recurrence" },
]

export const template = {
  category: "DP",
  pattern: "Same-or-different recurrence",
  templateName: "paint-fence",
  title: "Paint fence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Colours", text: "The recurrence is the same for any k." },
    { name: "Space", text: "Keep only the last two values." },
  ],
  patterns: [
    { name: "Same and different", text: "Track both cases for the last post." },
    { name: "Base cases", text: "Small n are set by hand." },
  ],
}
