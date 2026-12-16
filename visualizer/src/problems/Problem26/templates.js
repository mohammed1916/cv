// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Read and write pointers",
  templateName: "sorted-dedupe-pointers",
  title: "Remove Duplicates from Sorted Array",
  similarProblems: [
    { number: 80, title: "Remove Duplicates from Sorted Array II", relation: 'similar_to', pattern: "read and write pointers" },
    { number: 27, title: "Remove Element", relation: 'similar_to', pattern: "read and write pointers" },
    { number: 283, title: "Move Zeroes", relation: 'similar_to', pattern: "read and write pointers" },
  ],
  code: python,
  commonChanges: [
    { name: "Allowed copies", text: "Compare against the value k places back in the kept part to allow k copies." },
    { name: "Remove a value", text: "Skip the comparison and keep any element that differs from a given value." },
  ],
  patterns: [
    { name: "Reader and writer", text: "The reader scans every item while the writer marks the end of the kept prefix." },
    { name: "Sorted so neighbours", text: "Equal values sit together, so one comparison with the last kept value is enough." },
  ],
};
