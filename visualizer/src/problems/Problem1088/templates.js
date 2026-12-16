// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Build from valid digits",
  templateName: "problem1088-build-from-valid-digits",
  title: "Confusing number II",
  similarProblems: [
    { number: 1056, title: "Confusing Number", relation: 'similar_to', pattern: "rotate digits and compare" },
    { number: 902, title: "Numbers At Most N Given Digit Set", relation: 'similar_to', pattern: "build numbers from allowed digits" },
  ],
  code: python,
  commonChanges: [
    { name: "Allowed digits", text: "Use 0, 1, 6, 8, 9 and prune above n." },
    { name: "Rotate check", text: "Compare the rotated number to the original." },
  ],
  patterns: [
    { name: "DFS on digits", text: "Append allowed digits while under n." },
    { name: "Skip leading zero", text: "Do not start a number with zero." },
  ],
};
