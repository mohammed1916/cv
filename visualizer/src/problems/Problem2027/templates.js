// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Take a window of three at each X.
import { python } from './algorithm';

const SIMILAR = [
  { number: 45, title: "Jump Game II", relation: 'similar_to', pattern: "greedy covering" },
  { number: 435, title: "Non-overlapping Intervals", relation: 'similar_to', pattern: "greedy choice" },
];

export const template = {
  category: "Greedy",
  pattern: "Cover each X",
  templateName: "cover-with-window",
  title: "Minimum moves to convert",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other width", text: "Change the window." },
    { name: "Count X", text: "Count total." },
  ],
  patterns: [
    { name: "Skip covered", text: "Jump ahead by three." },
    { name: "Greedy start", text: "Start at first X." },
  ],
};
