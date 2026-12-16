// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Doubling subtraction",
  templateName: "divide-by-doubling",
  title: "Divide Two Integers",
  similarProblems: [
    { number: 50, title: "Pow(x, n)", relation: 'similar_to', pattern: "doubling subtraction" },
    { number: 69, title: "Sqrt(x)", relation: 'similar_to', pattern: "doubling subtraction" },
    { number: 371, title: "Sum of Two Integers", relation: 'similar_to', pattern: "doubling subtraction" },
  ],
  code: python,
  commonChanges: [
    { name: "Sign handling", text: "Work with absolute values and apply the sign at the end." },
    { name: "Overflow", text: "Clamp the one case that overflows the 32-bit range." },
  ],
  patterns: [
    { name: "Doubling", text: "Doubling the divisor finds the largest fitting multiple in logarithmic steps." },
    { name: "Bit shifts", text: "Shifts replace multiplication by two without using multiplication." },
  ],
};
