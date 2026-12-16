// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 136, title: "Single Number", relation: "similar_to", pattern: "pairs cancel with XOR" },
  { number: 260, title: "Single Number III", relation: "similar_to", pattern: "two values appear once" },
  { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "bit counting basics" },
];

export const template = {
  category: "Bit manipulation",
  pattern: "Bit counts modulo three",
  templateName: "bit-count-mod-three",
  title: "Single Number II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Repeat count", text: "Use modulo k bit counts when others appear k times." },
    { name: "Two singles", text: "Split values by a set bit of the combined XOR for two singles." },
  ],
  patterns: [
    { name: "Two state variables", text: "Two masks track the count modulo three for every bit at once." },
    { name: "Reset on three", text: "When a bit reaches three it returns to zero." },
  ],
};
