// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Count the complement",
  templateName: "problem1012-count-the-complement",
  title: "Numbers With Repeated Digits",
  similarProblems: [
    { number: 357, title: "Count Numbers with Unique Digits", relation: 'similar_to', pattern: "count digit strings with no repeat" },
    { number: 902, title: "Numbers At Most N Given Digit Set", relation: 'similar_to', pattern: "digit by digit counting" },
    { number: 233, title: "Number of Digit One", relation: 'similar_to', pattern: "count by digits" },
  ],
  code: python,
  commonChanges: [
    { name: "Complement", text: "Count the numbers with all digits different, then subtract from n." },
    { name: "Prefix", text: "Walk the digits of n and fix each prefix." },
  ],
  patterns: [
    { name: "Shorter numbers", text: "Count all unique-digit numbers with fewer digits first." },
    { name: "Same length", text: "For the same length, count under each prefix limit with a used-digit set." },
  ],
};
