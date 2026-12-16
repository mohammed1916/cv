// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Run length accumulation.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1759, title: "Count Number of Homogenous Substrings", relation: 'similar_to', pattern: "a run of equal characters" },
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "runs of ones" },
  { number: 713, title: "Subarray Product Less Than K", relation: 'similar_to', pattern: "counting slices ending at each index" },
];

export const template = {
  category: "String",
  pattern: "Run length accumulation",
  templateName: "run-length-sum",
  title: "Number of Substrings With Only 1s",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other character", text: "Count runs of another symbol." },
    { name: "Longest only", text: "Track only the longest run." },
  ],
  patterns: [
    { name: "Add the run", text: "Each new one adds the current run length." },
    { name: "Reset on zero", text: "Set the run to zero at a zero." },
  ],
};
