// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 193, title: "Valid Phone Numbers", relation: 'variation_of', pattern: "filter lines of a file one at a time" },
  { number: 192, title: "Word Frequency", relation: 'similar_to', pattern: "process a file as a stream" },
  { number: 194, title: "Transpose File", relation: 'similar_to', pattern: "line-oriented text processing" },
]

export const template = {
  category: "Shell",
  pattern: "Line counter",
  templateName: "nth-line",
  title: "Tenth line",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Which line", text: "Replace ten with any n, or take the last line by keeping the most recent one." },
    { name: "Range", text: "Print lines a to b by checking a lower and an upper bound." },
  ],
  patterns: [
    { name: "Stream reading", text: "Read one line at a time instead of loading the whole file." },
    { name: "Early exit", text: "Stop as soon as the wanted line is printed." },
  ],
}
