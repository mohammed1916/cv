// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Read and write pointers",
  templateName: "keep-two-copies",
  title: "Remove Duplicates from Sorted Array II",
  similarProblems: [
    { number: 26, title: "Remove Duplicates from Sorted Array", relation: 'similar_to', pattern: "read and write pointers" },
    { number: 27, title: "Remove Element", relation: 'similar_to', pattern: "read and write pointers" },
    { number: 283, title: "Move Zeroes", relation: 'similar_to', pattern: "read and write pointers" },
  ],
  code: python,
  commonChanges: [
    { name: "Copy count", text: "Compare with the element k places back to allow k copies." },
    { name: "Unsorted", text: "Use a counter map if the array is not sorted." },
  ],
  patterns: [
    { name: "Look two back", text: "Compare with the kept value two places behind the writer." },
    { name: "In place", text: "The writer index becomes the new length." },
  ],
};
