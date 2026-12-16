// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Cut a string into groups of size k and pad the last group with a fill letter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 6, title: "Zigzag Conversion", relation: 'similar_to', pattern: "split a string in a fixed pattern" },
  { number: 443, title: "String Compression", relation: 'similar_to', pattern: "build output while scanning" },
  { number: 1768, title: "Merge Strings Alternately", relation: 'similar_to', pattern: "build a string from pieces" },
];

export const template = {
  category: "String",
  pattern: "Chunking",
  templateName: "fixed-chunks",
  title: "Divide a String Into Groups of Size k",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Group from the end", text: "Start grouping from the right." },
    { name: "Different padding", text: "Pad on the left instead." },
  ],
  patterns: [
    { name: "Step by k", text: "Advance the start index by k each time." },
    { name: "Pad the last", text: "Add fill only to the final chunk." },
  ],
};
