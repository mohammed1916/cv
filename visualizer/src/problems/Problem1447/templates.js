// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// GCD filter over pairs.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1071, title: "Greatest Common Divisor of Strings", relation: 'similar_to', pattern: "a greatest common divisor test" },
  { number: 1979, title: "Find Greatest Common Divisor of Array", relation: 'similar_to', pattern: "gcd computed by repeated remainders" },
];

export const template = {
  category: "Math",
  pattern: "GCD filter over pairs",
  templateName: "gcd-filter",
  title: "Simplified Fractions",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Include one", text: "Allow numerator equal to denominator to include one." },
    { name: "Different bound", text: "Cap the numerator separately from the denominator." },
  ],
  patterns: [
    { name: "Coprime test", text: "A pair is in lowest terms exactly when the gcd is one." },
    { name: "Nested loops", text: "Loop denominators and numerators and filter." },
  ],
};
