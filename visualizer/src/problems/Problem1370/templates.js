// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Count letters, then sweep.
import { python } from './algorithm';

const SIMILAR = [
  { number: 451, title: "Sort Characters By Frequency", relation: "similar_to", pattern: "letter counts drive the order" },
  { number: 767, title: "Reorganize String", relation: "similar_to", pattern: "rearrange by counts under a rule" },
  { number: 387, title: "First Unique Character in a String", relation: "similar_to", pattern: "count letters, then scan" },
];

export const template = {
  category: "Counting",
  pattern: "Count letters, then sweep",
  templateName: "count-letters-then-sweep",
  title: "Increasing Decreasing String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pattern", text: "Change the sweep pattern." },
    { name: "Alphabet", text: "Use a map for larger alphabets." },
  ],
  patterns: [
    { name: "Fixed 26 slots", text: "A short array replaces a map." },
    { name: "Alternate direction", text: "Reverse the sweep each round." },
  ],
};
