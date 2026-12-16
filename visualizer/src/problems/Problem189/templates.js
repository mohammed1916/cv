// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 61, title: "Rotate List", relation: 'variation_of', pattern: "rotation of a linked list by k" },
  { number: 186, title: "Reverse Words in a String II", relation: 'similar_to', pattern: "reverse whole then reverse parts" },
  { number: 48, title: "Rotate Image", relation: 'similar_to', pattern: "in-place rearrangement by reversals" },
]

export const template = {
  category: "Array",
  pattern: "Three reversals",
  templateName: "reverse-three-times",
  title: "Rotate array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Rotate left by reversing the first k first, or use length minus k." },
    { name: "Extra space", text: "A copy with index (i + k) % n is simpler when space is not limited." },
  ],
  patterns: [
    { name: "Reduce k", text: "Take k modulo n before moving anything." },
    { name: "Reverse helper", text: "A reverse(lo, hi) helper with two pointers does all three steps." },
  ],
}
