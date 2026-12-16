// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Cost by day",
  templateName: "problem983-cost-by-day",
  title: "Minimum Cost For Tickets",
  similarProblems: [
    { number: 322, title: "Coin Change", relation: 'similar_to', pattern: "minimum cost from choices" },
    { number: 70, title: "Climbing Stairs", relation: 'similar_to', pattern: "dp over a timeline" },
    { number: 746, title: "Min Cost Climbing Stairs", relation: 'similar_to', pattern: "cheapest cost to reach a step" },
  ],
  code: python,
  commonChanges: [
    { name: "Pass lengths", text: "Add or change pass options by editing the look-back windows." },
    { name: "Non-travel day", text: "A day with no trip costs what the previous day cost." },
  ],
  patterns: [
    { name: "Min over passes", text: "For a travel day, take the cheapest of the three look-backs." },
    { name: "Day-indexed dp", text: "dp[d] is the least cost to cover days up to d." },
  ],
};
