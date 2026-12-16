// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Decide whether reversing the digits of a number twice gives back the same number.
import { python } from './algorithm';

const SIMILAR = [
  { number: 7, title: "Reverse Integer", relation: 'similar_to', pattern: "reverse the digits of a number" },
  { number: 9, title: "Palindrome Number", relation: 'similar_to', pattern: "compare a number with its reversal" },
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "reason about digit structure" },
];

export const template = {
  category: "Math",
  pattern: "Digit property check",
  templateName: "digit-property",
  title: "A Number After a Double Reversal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other base", text: "Test the last digit in that base." },
    { name: "Reverse once", text: "Compute the reversal directly and compare." },
  ],
  patterns: [
    { name: "Last digit rule", text: "A property of the final digit decides the answer." },
    { name: "No loop", text: "The answer is a constant time check." },
  ],
};
