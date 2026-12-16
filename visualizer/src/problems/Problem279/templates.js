// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 322, title: "Coin Change", relation: 'variation_of', pattern: "fewest coins to reach an amount" },
  { number: 343, title: "Integer Break", relation: 'similar_to', pattern: "splitting a number by dynamic programming" },
  { number: 518, title: "Coin Change II", relation: 'similar_to', pattern: "counting ways" },
]

export const template = {
  category: "DP",
  pattern: "Coin change with squares",
  templateName: "square-coin-dp",
  title: "Perfect squares",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Counting", text: "Count ways instead of the minimum by adding results." },
    { name: "Math", text: "Four-square theorem gives a constant-ish solution." },
  ],
  patterns: [
    { name: "Square list", text: "Only squares up to n are tried." },
    { name: "Table", text: "dp[i] = 1 + min of dp[i - square]." },
  ],
}
