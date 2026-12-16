// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Flip the diagonal bit of each string.
import { python } from './algorithm';

const SIMILAR = [
  { number: 268, title: "Missing Number", relation: 'similar_to', pattern: "finds a value not in the list" },
  { number: 136, title: "Single Number", relation: 'similar_to', pattern: "one value that stands out" },
];

export const template = {
  category: "Diagonal argument",
  pattern: "Flip the diagonal",
  templateName: "diagonal-flip",
  title: "Unique binary string",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Any missing string", text: "Return any string that is not listed, found by a set." },
    { name: "Smallest missing", text: "Return the smallest missing value by enumeration." },
  ],
  patterns: [
    { name: "Diagonal differs", text: "Position i differs from string i." },
    { name: "Equal length", text: "The length equals the string count." },
  ],
};
