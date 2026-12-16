// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Running sum max.
import { python } from './algorithm';

const SIMILAR = [
  { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "running sums" },
  { number: 1480, title: "Running Sum of 1d Array", relation: 'similar_to', pattern: "prefix sums" },
];

export const template = {
  category: "Prefix Sum",
  pattern: "Running sum max",
  templateName: 'problem1732-main',
  title: "Find the Highest Altitude",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Metric", text: "Track the minimum." },
    { name: "Start", text: "Change the start." },
  ],
  patterns: [
    { name: "Running sum", text: "Prefix totals." },
    { name: "Include zero", text: "The start is a point." },
  ],
};
