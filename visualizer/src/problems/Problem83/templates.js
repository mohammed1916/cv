// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Skip equal neighbours",
  templateName: "dedupe-sorted-list",
  title: "Remove Duplicates from Sorted List",
  similarProblems: [
    { number: 82, title: "Remove Duplicates from Sorted List II", relation: 'similar_to', pattern: "skip equal neighbours" },
    { number: 26, title: "Remove Duplicates from Sorted Array", relation: 'similar_to', pattern: "skip equal neighbours" },
    { number: 21, title: "Merge Two Sorted Lists", relation: 'similar_to', pattern: "skip equal neighbours" },
  ],
  code: python,
  commonChanges: [
    { name: "Remove all copies", text: "Use a dummy head and drop every value that repeats." },
    { name: "Unsorted list", text: "Remember seen values in a set." },
  ],
  patterns: [
    { name: "Compare with next", text: "If the next value is equal, relink past it." },
    { name: "Stay on equal", text: "Do not advance until the next value differs." },
  ],
};
