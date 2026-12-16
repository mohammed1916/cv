// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Closed form on a range.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1295, title: "Find Numbers with Even Number of Digits", relation: 'similar_to', pattern: "a numeric property test" },
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "a number result by arithmetic" },
];

export const template = {
  category: "Math",
  pattern: "Closed form on a range",
  templateName: "range-count-formula",
  title: "Count Odd Numbers in an Interval Range",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Even numbers", text: "Count evens with the matching formula." },
    { name: "Multiples", text: "Count multiples of m with integer division." },
  ],
  patterns: [
    { name: "Count up to", text: "The answer is the count to high minus the count below low." },
    { name: "No loop", text: "Arithmetic on the endpoints replaces a scan." },
  ],
};
