// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Map letters to alphabet positions then add digits repeatedly.
import { python } from './algorithm';

const SIMILAR = [
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "repeated digit sum" },
  { number: 171, title: "Excel Sheet Column Number", relation: 'similar_to', pattern: "letters turned into numbers" },
];

export const template = {
  category: "Simulation",
  pattern: "Convert then repeat digit sums",
  templateName: "repeat-digit-sum",
  title: "Digit sum after conversion",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other mapping", text: "Replace the letter-to-number rule while the digit-sum loop stays." },
    { name: "Early stop", text: "Stop when the value has one digit, since more rounds change nothing." },
  ],
  patterns: [
    { name: "Digit sum loop", text: "Sum the digits of the current number each round." },
    { name: "String first", text: "Build the digit string before summing." },
  ],
};
