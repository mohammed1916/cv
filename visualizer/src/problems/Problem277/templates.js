// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 997, title: "Find the Town Judge", relation: 'variation_of', pattern: "trust graph with in-degree and out-degree" },
  { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "relationship matrix" },
]

export const template = {
  category: "Graph",
  pattern: "Candidate elimination",
  templateName: "celebrity-candidate",
  title: "Find the celebrity",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Counting", text: "Count in-degree and out-degree for a simple check." },
    { name: "Calls", text: "The two-pass method keeps knows calls linear." },
  ],
  patterns: [
    { name: "Eliminate", text: "One call removes one possible celebrity." },
    { name: "Verify", text: "Always verify the survivor against everyone." },
  ],
}
