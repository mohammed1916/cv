// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array scan",
  pattern: "Min then digits",
  templateName: "problem1085-min-then-digits",
  title: "Sum of digits in the minimum number",
  similarProblems: [
    { number: 1281, title: "Subtract the Product and Sum of Digits of an Integer", relation: 'similar_to', pattern: "digit arithmetic" },
    { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "repeated digit sum" },
  ],
  code: python,
  commonChanges: [
    { name: "Digit rule", text: "Parity of the digit sum decides the output." },
    { name: "Min or max", text: "Use max for the largest value instead." },
  ],
  patterns: [
    { name: "Single pass min", text: "Track the smallest value while scanning." },
    { name: "Digit loop", text: "Use modulo ten and divide ten repeatedly." },
  ],
};
