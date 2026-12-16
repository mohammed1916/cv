// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 297, title: "Serialize and Deserialize Binary Tree", relation: 'variation_of', pattern: "encode structure to a string" },
  { number: 428, title: "Serialize and Deserialize N-ary Tree", relation: 'similar_to', pattern: "encode a tree" },
  { number: 535, title: "Encode and Decode TinyURL", relation: 'similar_to', pattern: "encode and decode round trip" },
]

export const template = {
  category: "Design",
  pattern: "Length-prefixed encoding",
  templateName: "length-prefix",
  title: "Encode and decode strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Delimiter", text: "Escape the delimiter instead of using lengths." },
    { name: "Binary", text: "Use fixed width length headers for binary-safe data." },
  ],
  patterns: [
    { name: "Length first", text: "Read the length, then read exactly that many characters." },
    { name: "Round trip", text: "decode(encode(x)) must equal x." },
  ],
}
