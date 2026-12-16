// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Change the leftmost digit",
  templateName: "problem1323-change-the-leftmost-digit",
  title: "Maximum 69 Number",
  similarProblems: [
    { number: 1432, title: "Max Difference You Can Get From Changing an Integer", relation: 'similar_to', pattern: "change one digit to maximise" },
    { number: 670, title: "Maximum Swap", relation: 'similar_to', pattern: "best digit change by position" },
  ],
  code: python,
  commonChanges: [
    { name: "Which digit", text: "Change the leftmost 6 to a 9." },
    { name: "No sixes", text: "If there is no 6, the number is already the largest." },
  ],
  patterns: [
    { name: "Leftmost wins", text: "A higher position outweighs lower ones." },
    { name: "One change", text: "Only one change is allowed." },
  ],
};
