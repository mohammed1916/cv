// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 203, title: "Remove Linked List Elements", relation: 'variation_of', pattern: "deleting by value with the head" },
  { number: 83, title: "Remove Duplicates from Sorted List", relation: 'similar_to', pattern: "unlinking nodes" },
]

export const template = {
  category: "Linked List",
  pattern: "Copy next and bypass",
  templateName: "copy-next",
  title: "Delete node in a linked list",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "With head", text: "With head access, relink the previous node instead of copying." },
    { name: "Side effects", text: "Copying is unsafe when other references to the next node exist." },
  ],
  patterns: [
    { name: "Overwrite", text: "Replace the value and the pointer of the given node." },
    { name: "Not the tail", text: "The next node must exist." },
  ],
}
