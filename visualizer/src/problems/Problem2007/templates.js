// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort and pair each value with its double.
import { python } from './algorithm';

const SIMILAR = [
  { number: 954, title: "Array of Doubled Pairs", relation: 'similar_to', pattern: "pairs each value with its double" },
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "partner lookup" },
];

export const template = {
  category: "Sorting and counting",
  pattern: "Smallest first pairing",
  templateName: "smallest-first-pairing",
  title: "Original from doubled array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Triple", text: "Pair with three times." },
    { name: "Check only", text: "Return a boolean." },
  ],
  patterns: [
    { name: "Smallest first", text: "The smallest remaining must pair with its double." },
    { name: "Zero case", text: "Zeros pair with zeros." },
  ],
};
