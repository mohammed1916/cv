// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Read and write pointers",
  templateName: "remove-value-pointers",
  title: "Remove Element",
  similarProblems: [
    { number: 26, title: "Remove Duplicates from Sorted Array", relation: 'similar_to', pattern: "read and write pointers" },
    { number: 283, title: "Move Zeroes", relation: 'similar_to', pattern: "read and write pointers" },
    { number: 80, title: "Remove Duplicates from Sorted Array II", relation: 'similar_to', pattern: "read and write pointers" },
  ],
  code: python,
  commonChanges: [
    { name: "Swap with the end", text: "If order does not matter, replace a matching item with the last one and shrink." },
    { name: "Zeroes", text: "Treat zero as the value to remove and fill the rest with zeroes." },
  ],
  patterns: [
    { name: "Reader and writer", text: "Copy only the items to keep; the writer index is the new length." },
    { name: "In place", text: "Overwrite the array instead of building a new one." },
  ],
};
