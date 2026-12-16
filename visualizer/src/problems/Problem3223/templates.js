// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "repeated removal of characters" },
  { number: 387, title: "First Unique Character in a String", relation: "similar_to", pattern: "decide per letter from its count" },
];

export const template = {
  category: 'Hash Table',
  pattern: 'Parity of letter counts',
  templateName: 'problem3223-main',
  title: 'Minimum Length of String After Operations',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Removal size", text: "Change how many equal letters an operation removes." },
    { name: "Per letter", text: "Each letter is independent, so combine the results by addition." },
    { name: "Case", text: "Treat uppercase and lowercase as separate letters or as the same." },
  ],
  patterns: [
    { name: "Count each letter", text: "Tally the frequency of every letter." },
    { name: "Parity of the count", text: "A letter with count at least three ends as one or two, by parity." },
  ],
};
