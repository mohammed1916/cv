// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sliding window",
  pattern: "Window of three",
  templateName: "problem1078-window-of-three",
  title: "Occurrences after bigram",
  similarProblems: [
    { number: 1002, title: "Find Common Characters", relation: 'similar_to', pattern: "scan and match tokens" },
    { number: 1496, title: "Path Crossing", relation: 'similar_to', pattern: "simple scan with state" },
  ],
  code: python,
  commonChanges: [
    { name: "Window size", text: "Change the window to match a longer phrase." },
    { name: "Match rule", text: "Compare the first words only; collect the next one." },
  ],
  patterns: [
    { name: "Split text", text: "Split into words and walk by index." },
    { name: "Collect the third", text: "Append the third word when the first two match." },
  ],
};
