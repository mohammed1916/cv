// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: digit classes.
import { python } from './algorithm'

const SIMILAR = [
  { number: 233, title: "Number of Digit One", relation: 'similar_to', pattern: "same digit classes idea" },
  { number: 902, title: "Numbers At Most N Given Digit Set", relation: 'similar_to', pattern: "same digit classes idea" },
];

export const template = {
  category: "Math",
  pattern: "Digit classes",
  templateName: "digit-class-count",
  title: "Rotated Digits",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Digit classes", text: "Classify digits as invalid, same or different." },
    { name: "Faster counting", text: "A digit DP counts without looping." },
  ],
  patterns: [
    { name: "Valid and different", text: "Need at least one changing digit and no invalid one." },
    { name: "Loop", text: "Test each number from one to n." },
  ],
};
