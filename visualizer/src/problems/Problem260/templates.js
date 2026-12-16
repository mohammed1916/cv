// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 136, title: "Single Number", relation: 'variation_of', pattern: "XOR of the whole list" },
  { number: 137, title: "Single Number II", relation: 'similar_to', pattern: "count bits mod three" },
  { number: 268, title: "Missing Number", relation: 'similar_to', pattern: "XOR with indices" },
]

export const template = {
  category: "Bit Manipulation",
  pattern: "XOR and split by a bit",
  templateName: "xor-split",
  title: "Single number III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Lowest bit", text: "x & -x isolates one differing bit." },
    { name: "Hash version", text: "A counter works if extra space is allowed." },
  ],
  patterns: [
    { name: "Group by bit", text: "Numbers with and without that bit separate the two singles." },
    { name: "XOR each group", text: "Each group XORs to one single number." },
  ],
}
