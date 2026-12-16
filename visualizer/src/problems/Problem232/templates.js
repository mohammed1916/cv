// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 225, title: "Implement Stack using Queues", relation: 'variation_of', pattern: "the mirror design" },
  { number: 155, title: "Min Stack", relation: 'similar_to', pattern: "stack-based design" },
]

export const template = {
  category: "Design",
  pattern: "Two stacks",
  templateName: "two-stack-queue",
  title: "Queue from stacks",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Amortised cost", text: "Moving only when the output stack is empty keeps each element moved once." },
    { name: "Peek", text: "Peek uses the same move step as pop." },
  ],
  patterns: [
    { name: "Lazy transfer", text: "Do the transfer only when needed." },
    { name: "Reverse by moving", text: "Moving all items reverses their order, giving queue order." },
  ],
}
