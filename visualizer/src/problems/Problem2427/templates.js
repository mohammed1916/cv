// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Loop over the smaller number",
  templateName: "number-of-common-factors",
  title: "Number of Common Factors",
  similarProblems: [
    { number: 1390, title: "Four Divisors", relation: "similar_to", pattern: "enumerate divisors" },
    { number: 1979, title: "Find Greatest Common Divisor of Array", relation: "similar_to", pattern: "gcd as shortcut" },
  ],
  code: python,
  commonChanges: [
    { name: "Via gcd", text: "All common factors are the factors of gcd(a, b), so loop only up to that." },
    { name: "Square root", text: "Count factors up to the square root and pair them." },
  ],
  patterns: [
    { name: "Upper bound", text: "The loop runs to the smaller number." },
    { name: "Both divide", text: "A number counts when it divides both inputs." },
  ],
};
