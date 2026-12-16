// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the integers from 1 to a limit whose digits add to an even number.
import { python } from './algorithm';

const SIMILAR = [
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "digit sums" },
  { number: 233, title: "Number of Digit One", relation: 'similar_to', pattern: "counting digits" },
  { number: 357, title: "Count Numbers with Unique Digits", relation: 'similar_to', pattern: "digit counting" },
];

export const template = {
  category: "Math",
  pattern: "Digit sum parity",
  templateName: "digit-sum-parity",
  title: "Count Integers With Even Digit Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Odd sums", text: "Count the odd ones instead." },
    { name: "Larger limit", text: "Use the half-and-half formula." },
  ],
  patterns: [
    { name: "Digit sum", text: "Add the digits of each value." },
    { name: "Parity", text: "Test the sum modulo two." },
  ],
};
