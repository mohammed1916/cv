// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 237, title: "Delete Node in a Linked List", relation: 'variation_of', pattern: "unlinking a node" },
  { number: 19, title: "Remove Nth Node From End of List", relation: 'similar_to', pattern: "dummy head for head removal" },
  { number: 83, title: "Remove Duplicates from Sorted List", relation: 'similar_to', pattern: "skip nodes while walking" },
]

export const template = {
  category: "Linked List",
  pattern: "Dummy head with skip",
  templateName: "dummy-head-skip",
  title: "Remove linked list elements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Match rule", text: "Replace the equality test to drop duplicates or nodes in a set." },
    { name: "Recursive form", text: "Return the next call result when the head matches." },
  ],
  patterns: [
    { name: "Dummy node", text: "A node before the head removes the special case for the first element." },
    { name: "Keep previous", text: "Only advance prev when the current node is kept." },
  ],
}
