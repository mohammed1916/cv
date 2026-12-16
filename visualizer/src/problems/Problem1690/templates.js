// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Interval game DP.
import { python } from './algorithm';

const SIMILAR = [
  { number: 877, title: "Stone Game", relation: 'similar_to', pattern: "interval game" },
  { number: 486, title: "Predict the Winner", relation: 'similar_to', pattern: "best difference on an interval" },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Interval game DP",
  templateName: 'problem1690-main',
  title: "Stone Game VII",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Score rule", text: "Score the sum of the remaining stones." },
    { name: "Memory", text: "Use a one dimension rolling row." },
  ],
  patterns: [
    { name: "Interval by length", text: "Solve short ranges first." },
    { name: "Difference form", text: "dp stores the current player margin." },
  ],
};
