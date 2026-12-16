// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the subtraction steps before one of two numbers becomes zero.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1979, title: "Find Greatest Common Divisor of Array", relation: 'similar_to', pattern: "greatest common divisor" },
  { number: 1342, title: "Number of Steps to Reduce a Number to Zero", relation: 'similar_to', pattern: "count reduction steps" },
  { number: 365, title: "Water and Jug Problem", relation: 'similar_to', pattern: "number theory with repeated subtraction" },
];

export const template = {
  category: "Math",
  pattern: "Subtractive Euclid",
  templateName: "subtractive-euclid",
  title: "Count Operations to Obtain Zero",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Use division", text: "Replace repeated subtraction with remainder to count faster." },
    { name: "Report the gcd", text: "Return the final non-zero value." },
  ],
  patterns: [
    { name: "Reduce the larger", text: "Always subtract from the larger value." },
    { name: "Count steps", text: "Increase the counter on each subtraction." },
  ],
};
