// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3304, title: "Find the K-th Character in String Game I", relation: "similar_to", pattern: "same game with a simple rule" },
  { number: 779, title: "K-th Symbol in Grammar", relation: "similar_to", pattern: "recursive halving of a growing string" },
  { number: 880, title: "Decoded String at Index", relation: "similar_to", pattern: "walk back through repeated doubling" },
];

export const template = {
  category: "Math",
  pattern: "Track the length through operations",
  templateName: "find-the-k-th-character-in-string-game-ii",
  title: "Find the K-th Character in String Game II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Operation values", text: "Each operation either copies the string or shifts it by one letter." },
    { name: "Large k", text: "Use recursion on the half, tracking how many shifts were added." },
    { name: "Wrap", text: "Letters wrap from z back to a." },
  ],
  patterns: [
    { name: "Track the length", text: "The string length doubles after each operation." },
    { name: "Walk back", text: "If k is in the second half, subtract the half and add one shift when the operation is one." },
  ],
};
