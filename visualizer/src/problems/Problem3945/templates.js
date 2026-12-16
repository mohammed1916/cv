import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Digit counts weighted by digit value",
  templateName: "problem3945-main",
  title: "Digit Frequency Score",
  similarProblems: [
    { number: 1281, title: "Subtract the Product and Sum of Digits of an Integer", relation: "similar_to", pattern: "loop over the digits of an integer" },
    { number: 258, title: "Add Digits", relation: "similar_to", pattern: "repeated digit operations" },
    { number: 2283, title: "Check if Number Has Equal Digit Count and Digit Value", relation: "similar_to", pattern: "compare digit counts with digit values" },
  ],
  code: python,
  commonChanges: [
    { name: "Squared weight", text: "Weight each digit by its square or by its position." },
    { name: "Distinct digits only", text: "Count each digit once and multiply by its value." },
    { name: "String input", text: "Loop over the characters if the number is given as a string." },
  ],
  patterns: [
    { name: "Digit loop", text: "Take n % 10 and n // 10 to read each digit." },
    { name: "Score from counts", text: "Add digit times count for every digit seen." },
  ],
};
