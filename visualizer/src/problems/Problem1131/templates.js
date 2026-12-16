// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math trick",
  pattern: "Four sign combinations",
  templateName: "problem1131-four-sign-combinations",
  title: "Maximum of absolute value expression",
  similarProblems: [
    { number: 1330, title: "Reverse Subarray To Maximize Array Value", relation: 'similar_to', pattern: "absolute values via sign cases" },
    { number: 1014, title: "Best Sightseeing Pair", relation: 'similar_to', pattern: "split a formula with an index term" },
  ],
  code: python,
  commonChanges: [
    { name: "Dimension", text: "More lists give more sign combinations." },
    { name: "Spread", text: "Take max minus min for each combination." },
  ],
  patterns: [
    { name: "Expand absolute value", text: "Each absolute value becomes plus or minus." },
    { name: "Max minus min", text: "The best for each combo is the range of values." },
  ],
};
