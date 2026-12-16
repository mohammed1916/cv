// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: fix the first drop.
import { python } from './algorithm'

const SIMILAR = [
  { number: 402, title: "Remove K Digits", relation: 'similar_to', pattern: "same fix the first drop idea" },
  { number: 670, title: "Maximum Swap", relation: 'similar_to', pattern: "same fix the first drop idea" },
];

export const template = {
  category: "Greedy",
  pattern: "Fix the first drop",
  templateName: "digit-greedy-fill",
  title: "Monotone Increasing Digits",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Scan from the right to cascade decrements." },
    { name: "Fill digit", text: "Use nine to keep the result as large as possible." },
  ],
  patterns: [
    { name: "Greedy digits", text: "Work on the digit array, not the number." },
    { name: "Cascade", text: "Lowering a digit may break the previous pair." },
  ],
};
