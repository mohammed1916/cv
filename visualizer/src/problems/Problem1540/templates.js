// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Repeated shift counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "a map of counts" },
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "counts across two strings" },
];

export const template = {
  category: "Hash table",
  pattern: "Repeated shift counts",
  templateName: "repeat-shift-count",
  title: "Can Convert String in K Moves",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cost limit", text: "Change the move budget rule." },
    { name: "Cyclic range", text: "Use another alphabet size for the wrap." },
  ],
  patterns: [
    { name: "Shift per column", text: "Compute the difference modulo the alphabet size." },
    { name: "Cycle on repeat", text: "A shift seen before costs one more cycle." },
  ],
};
