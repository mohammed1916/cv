// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 844, title: "Backspace String Compare", relation: 'similar_to', pattern: "compare two strings position by position" },
  { number: 1790, title: "Check if One String Swap Can Make Strings Equal", relation: 'similar_to', pattern: "at most one swap makes strings equal" },
  { number: 777, title: "Swap Adjacent in LR String", relation: 'similar_to', pattern: "change a string with a limited move" },
];

export const template = {
  category: "String",
  pattern: "Count mismatches",
  templateName: "buddy-strings",
  title: "Buddy Strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Swap count", text: "At most one swap, exactly one swap, or any number of swaps." },
    { name: "Equal strings", text: "With exactly one swap, equal strings need a repeated letter." },
  ],
  patterns: [
    { name: "Collect mismatches", text: "Store the positions where the strings differ." },
    { name: "Cross check", text: "Two mismatches must match crosswise." },
  ],
};
