// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count each letter and compare all counts with the first.
import { python } from './algorithm';

const SIMILAR = [
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "compares letter counts" },
  { number: 387, title: "First Unique Character in a String", relation: 'similar_to', pattern: "counts letters first" },
];

export const template = {
  category: "Hashing counts",
  pattern: "Count then compare counts",
  templateName: "frequency-compare",
  title: "Equal letter counts",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Allow one removal", text: "Allow one deletion by checking whether the counts differ by exactly one letter." },
    { name: "Other alphabet", text: "Use a hash map instead of a fixed array for larger alphabets." },
  ],
  patterns: [
    { name: "Count first", text: "Build all counts before judging." },
    { name: "Set of counts", text: "All counts equal means the set of counts has one element." },
  ],
};
