// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 232, title: "Implement Queue using Stacks", relation: 'variation_of', pattern: "the mirror design" },
  { number: 155, title: "Min Stack", relation: 'similar_to', pattern: "stack with extra state" },
  { number: 622, title: "Design Circular Queue", relation: 'similar_to', pattern: "queue design basics" },
]

export const template = {
  category: "Design",
  pattern: "Queue rotation",
  templateName: "queue-rotate",
  title: "Stack from queues",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Costly operation", text: "Make pop costly instead of push by moving items on pop." },
    { name: "Single queue", text: "One queue with rotation is enough; two queues is a common variant." },
  ],
  patterns: [
    { name: "Rotate after push", text: "Move the older items behind the new one." },
    { name: "Front is top", text: "The queue front always holds the stack top." },
  ],
}
