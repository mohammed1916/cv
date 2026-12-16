// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Boundary analysis",
  templateName: "problem1330-boundary-analysis",
  title: "Reverse Subarray To Maximize Array Value",
  similarProblems: [
    { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "best segment" },
    { number: 918, title: "Maximum Sum Circular Subarray", relation: 'similar_to', pattern: "boundary values" },
  ],
  code: python,
  commonChanges: [
    { name: "Total", text: "Start from the current sum of adjacent differences." },
    { name: "Gain", text: "Take the best gain among edge reversals and an interior pair." },
  ],
  patterns: [
    { name: "Only boundaries matter", text: "Interior differences stay the same under reversal." },
    { name: "Max and min", text: "The best pair of boundary values uses extremes." },
  ],
};
