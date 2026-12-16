// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 180, title: "Consecutive Numbers", relation: 'variation_of', pattern: "compare neighbouring rows" },
  { number: 181, title: "Employees Earning More Than Their Managers", relation: 'similar_to', pattern: "self join with a comparison" },
]

export const template = {
  category: "SQL",
  pattern: "Self join on adjacent dates",
  templateName: "adjacent-date-join",
  title: "Rising temperature",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Neighbour", text: "Use LAG over date order when every day is present." },
    { name: "Gap size", text: "Change the date difference to compare with a week earlier." },
  ],
  patterns: [
    { name: "Date difference", text: "Join on the previous date, not on the previous id." },
    { name: "Compare in the join", text: "Put the temperature test in the where clause after pairing." },
  ],
}
