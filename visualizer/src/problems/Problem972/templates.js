// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Convert to a fraction",
  templateName: "problem972-convert-to-a-fraction",
  title: "Equal Rational Numbers",
  similarProblems: [
    { number: 166, title: "Fraction to Recurring Decimal", relation: 'similar_to', pattern: "repeating decimals" },
    { number: 592, title: "Fraction Addition and Subtraction", relation: 'similar_to', pattern: "exact fractions" },
    { number: 65, title: "Valid Number", relation: 'similar_to', pattern: "parse number forms" },
  ],
  code: python,
  commonChanges: [
    { name: "Repeat part", text: "A repeat of length L adds the repeat digits over 10^L - 1." },
    { name: "Compare", text: "Cross-multiply instead of using floating point." },
  ],
  patterns: [
    { name: "Exact arithmetic", text: "Use integer numerators and denominators." },
    { name: "Parse parts", text: "Split the string into integer, non-repeating and repeating parts." },
  ],
};
