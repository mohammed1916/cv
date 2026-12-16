// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: 'variation_of', pattern: "sweep over start and end events" },
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "sorted interval sweep" },
  { number: 850, title: "Rectangle Area II", relation: 'similar_to', pattern: "sweep over x edges" },
]

export const template = {
  category: "Heap",
  pattern: "Sweep line with a max-heap",
  templateName: "sweep-line-heap",
  title: "The skyline problem",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Lazy delete", text: "Remove expired heap tops only when they reach the top." },
    { name: "Events", text: "Turn each building into a start and an end event and sort them." },
  ],
  patterns: [
    { name: "Compare to last height", text: "Add a point only when the new maximum differs from the previous one." },
    { name: "Tie order", text: "At the same x, process starts before ends and taller starts first." },
  ],
}
