// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Merge from the back",
  templateName: "merge-from-back",
  title: "Merge Sorted Array",
  similarProblems: [
    { number: 21, title: "Merge Two Sorted Lists", relation: 'similar_to', pattern: "merge from the back" },
    { number: 977, title: "Squares of a Sorted Array", relation: 'similar_to', pattern: "merge from the back" },
    { number: 26, title: "Remove Duplicates from Sorted Array", relation: 'similar_to', pattern: "merge from the back" },
  ],
  code: python,
  commonChanges: [
    { name: "Linked lists", text: "Attach the smaller front node to the tail instead." },
    { name: "Merge into new array", text: "Write to a fresh array from the front if space is allowed." },
  ],
  patterns: [
    { name: "Three pointers", text: "Keep a read pointer in each array and a write pointer at the end." },
    { name: "Leftovers", text: "Copy any remaining values from the second array." },
  ],
};
