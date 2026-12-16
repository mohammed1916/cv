// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: digit divisibility.
import { python } from './algorithm'

const SIMILAR = [
  { number: 202, title: "Happy Number", relation: 'similar_to', pattern: "same digit divisibility idea" },
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "same digit divisibility idea" },
];

export const template = {
  category: "Math",
  pattern: "Digit divisibility",
  templateName: "digit-check-range",
  title: "Self Dividing Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Digit test", text: "Swap the condition checked on each digit." },
    { name: "Range scan", text: "Loop over every number between the bounds." },
  ],
  patterns: [
    { name: "Peel digits", text: "Use remainder and integer division by ten." },
    { name: "Reject early", text: "Stop at the first failing digit." },
  ],
};
