// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find three consecutive integers whose sum is a given number, or report that none exist.
import { python } from './algorithm';

const SIMILAR = [
  { number: 453, title: "Minimum Moves to Equal Array Elements", relation: 'similar_to', pattern: "use a formula for a sum" },
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "number properties" },
  { number: 1342, title: "Number of Steps to Reduce a Number to Zero", relation: 'similar_to', pattern: "arithmetic on a number" },
];

export const template = {
  category: "Math",
  pattern: "Divisibility test",
  templateName: "divisibility-formula",
  title: "Find Three Consecutive Integers That Sum to a Given Number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More numbers", text: "Use k consecutive numbers and the divisibility of the sum by k." },
    { name: "Even numbers", text: "Step by two instead of one." },
  ],
  patterns: [
    { name: "Closed form", text: "Use the middle value directly." },
    { name: "Divisibility check", text: "Reject when the remainder is not zero." },
  ],
};
