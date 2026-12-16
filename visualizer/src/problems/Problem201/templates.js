// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 191, title: "Number of 1 Bits", relation: 'variation_of', pattern: "bit counting" },
  { number: 231, title: "Power of Two", relation: 'similar_to', pattern: "single-bit test" },
  { number: 338, title: "Counting Bits", relation: 'similar_to', pattern: "bit patterns across a range" },
]

export const template = {
  category: "Bit Manipulation",
  pattern: "Common binary prefix",
  templateName: "common-prefix-shift",
  title: "Bitwise AND of a range",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Alternative", text: "Clear the lowest set bit of right until it is not above left." },
    { name: "Other operators", text: "OR and XOR over a range need different prefix reasoning." },
  ],
  patterns: [
    { name: "Shared prefix", text: "Every bit after the first difference becomes 0 somewhere in the range." },
    { name: "Shift count", text: "Count shifts so the prefix can be moved back." },
  ],
}
