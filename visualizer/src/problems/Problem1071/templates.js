// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String math",
  pattern: "Prefix of gcd length",
  templateName: "problem1071-prefix-of-gcd-length",
  title: "Greatest common divisor of strings",
  similarProblems: [
    { number: 1979, title: "Find Greatest Common Divisor of Array", relation: 'similar_to', pattern: "gcd of lengths" },
    { number: 459, title: "Repeated Substring Pattern", relation: 'similar_to', pattern: "a string built by repeating a prefix" },
  ],
  code: python,
  commonChanges: [
    { name: "Check", text: "Test that both concatenations agree before using the gcd." },
    { name: "More strings", text: "Fold the gcd across a list of strings." },
  ],
  patterns: [
    { name: "GCD of lengths", text: "The length of the divisor is the gcd of both lengths." },
    { name: "Concatenation test", text: "If a+b differs from b+a, no common divisor exists." },
  ],
};
