// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 326, title: "Power of Three", relation: 'variation_of', pattern: "power test with another base" },
  { number: 342, title: "Power of Four", relation: 'similar_to', pattern: "single bit at an even position" },
  { number: 191, title: "Number of 1 Bits", relation: 'similar_to', pattern: "counting set bits" },
]

export const template = {
  category: "Bit Manipulation",
  pattern: "Single set bit test",
  templateName: "clear-lowest-bit",
  title: "Power of two",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other base", text: "Divide repeatedly, or use the largest power that fits and test divisibility." },
    { name: "Power of four", text: "Add a mask check that the bit sits at an even position." },
  ],
  patterns: [
    { name: "n and n-1", text: "Subtracting one flips the lowest set bit and the zeros below it." },
    { name: "Positive guard", text: "Check n is greater than zero first." },
  ],
}
