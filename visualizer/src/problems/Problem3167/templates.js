// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 443, title: "String Compression", relation: "similar_to", pattern: "letters followed by their counts" },
  { number: 604, title: "Design Compressed String Iterator", relation: "similar_to", pattern: "parse letters with multi-digit counts" },
  { number: 3163, title: "String Compression III", relation: "similar_to", pattern: "run-length compression of a string" },
];

export const template = {
  category: "String",
  pattern: "Combine groups per letter",
  templateName: "better-compression-of-string",
  title: "Better Compression of String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Output order", text: "Write letters alphabetically for this rule; keep first-seen order if the statement asks for that." },
    { name: "Big counts", text: "Parse each count as a whole number, since it can have several digits." },
    { name: "Another key", text: "Group by a different token, such as a word, with the same sum-by-key step." },
  ],
  patterns: [
    { name: "Sum per letter", text: "Add the frequency of every occurrence of a letter into one total." },
    { name: "Sorted write", text: "Print letters in alphabetical order, each followed by its total." },
  ],
};
