// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math and parsing",
  pattern: "Split, multiply, format",
  templateName: "split-multiply-format",
  title: "Complex Number Multiplication",
  similarProblems: [
    { number: 43, title: "Multiply Strings", relation: 'similar_to', pattern: "split, multiply, format" },
    { number: 415, title: "Add Strings", relation: 'similar_to', pattern: "split, multiply, format" },
  ],
  code: python,
  commonChanges: [
    { name: "Operation", text: "Replace the product by sum or division with its own formula." },
    { name: "Formatting", text: "Always print the imaginary sign explicitly." },
  ],
  patterns: [
    { name: "Parse parts", text: "Split at the plus sign and strip the trailing i." },
    { name: "Use i squared", text: "Real is ac minus bd, imaginary is ad plus bc." },
  ],
};
