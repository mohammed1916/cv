// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 227, title: "Basic Calculator II", relation: 'variation_of', pattern: "adds multiply and divide" },
  { number: 772, title: "Basic Calculator III", relation: 'similar_to', pattern: "brackets and all operators" },
  { number: 150, title: "Evaluate Reverse Polish Notation", relation: 'similar_to', pattern: "stack evaluation" },
]

export const template = {
  category: "Stack",
  pattern: "Sign stack for brackets",
  templateName: "sign-stack",
  title: "Basic calculator",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Operators", text: "Add multiply and divide with a term stack." },
    { name: "Unary minus", text: "Treat a leading minus as zero minus a term." },
  ],
  patterns: [
    { name: "Push on open", text: "Save the running total and sign when a bracket opens." },
    { name: "Pop on close", text: "Combine the bracket result with the saved sign." },
  ],
}
