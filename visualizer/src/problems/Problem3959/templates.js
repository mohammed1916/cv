import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Digit loop with a threshold",
  templateName: "check-good-integer",
  title: "Check Good Integer",
  similarProblems: [
    { number: 1281, title: "Subtract the Product and Sum of Digits of an Integer", relation: "similar_to", pattern: "compare two digit measures" },
    { number: 202, title: "Happy Number", relation: "similar_to", pattern: "sum of squares of the digits" },
    { number: 258, title: "Add Digits", relation: "similar_to", pattern: "digit sum" },
  ],
  code: python,
  commonChanges: [
    { name: "Other threshold", text: "Change 50 to the statement bound or flip the comparison." },
    { name: "Cubes", text: "Replace squares by cubes." },
    { name: "Return the difference", text: "Return the number instead of a Boolean." },
  ],
  patterns: [
    { name: "Two sums", text: "Sum the squares and the plain digits in one pass." },
    { name: "Compare the difference", text: "The integer is good when squares minus digits reaches the bound." },
  ],
};
