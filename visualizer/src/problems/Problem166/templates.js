// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 202, title: "Happy Number", relation: "similar_to", pattern: "detect a repeat in a sequence" },
  { number: 29, title: "Divide Two Integers", relation: "similar_to", pattern: "division without the operator" },
  { number: 65, title: "Valid Number", relation: "similar_to", pattern: "parse number formats" },
];

export const template = {
  category: "Hashing",
  pattern: "Remainder positions",
  templateName: "long-division-cycle",
  title: "Fraction to Recurring Decimal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Sign", text: "Handle the sign first, then work with absolute values." },
    { name: "Base", text: "Change the base for decimals in another base." },
  ],
  patterns: [
    { name: "Remainder map", text: "Store each remainder with its digit position." },
    { name: "Insert brackets", text: "Open a bracket at the first position of the repeated remainder." },
  ],
};
