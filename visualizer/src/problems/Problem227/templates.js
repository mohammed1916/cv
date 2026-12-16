// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 224, title: "Basic Calculator", relation: 'variation_of', pattern: "adds parentheses" },
  { number: 150, title: "Evaluate Reverse Polish Notation", relation: 'similar_to', pattern: "stack evaluation" },
  { number: 772, title: "Basic Calculator III", relation: 'similar_to', pattern: "full operators and parentheses" },
]

export const template = {
  category: "Stack",
  pattern: "Term stack with pending operator",
  templateName: "term-stack",
  title: "Basic calculator II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Parentheses", text: "Recurse or push state at an open bracket to support grouping." },
    { name: "Space", text: "Track the previous term in a variable to avoid the stack." },
  ],
  patterns: [
    { name: "Pending sign", text: "Remember the operator that came before the current number." },
    { name: "Final sum", text: "Add all stack entries at the end." },
  ],
}
