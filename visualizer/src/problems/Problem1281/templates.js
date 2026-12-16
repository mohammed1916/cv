// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Digit extraction",
  templateName: "problem1281-main",
  title: "Subtract the Product and Sum of Digits of an Integer",
  similarProblems: [
    {
      "number": 258,
      "title": "Add Digits",
      "relation": "similar_to",
      "pattern": "digit processing"
    },
    {
      "number": 202,
      "title": "Happy Number",
      "relation": "similar_to",
      "pattern": "digit operations"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Other digit stat", text: "Replace product and sum with another digit function." },
    { name: "String route", text: "Convert to a string and map each character." },
  ],
  patterns: [
    { name: "Modulo and divide", text: "Take n mod 10 then divide by 10." },
    { name: "Running totals", text: "Keep a running product and sum." },
  ],
};
