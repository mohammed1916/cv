// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Compress zeros.
import { python } from './algorithm';

const SIMILAR = [
  { number: 926, title: "Flip String to Monotone Increasing", relation: 'similar_to', pattern: "binary string structure" },
  { number: 1653, title: "Minimum Deletions to Make String Balanced", relation: 'similar_to', pattern: "binary string scan" },
];

export const template = {
  category: "Greedy",
  pattern: "Compress zeros",
  templateName: 'problem1702-main',
  title: "Maximum Binary String After Change",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Result", text: "Output the resulting string shape directly." },
    { name: "Count", text: "Count zeros after the first." },
  ],
  patterns: [
    { name: "Leading ones stay", text: "They are already best." },
    { name: "One zero left", text: "All zeros but one convert." },
  ],
};
