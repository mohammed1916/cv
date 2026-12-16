// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Sort and gaps",
  templateName: "problem1033-sort-and-gaps",
  title: "Moving Stones Until Consecutive",
  similarProblems: [
    { number: 1040, title: "Moving Stones Until Consecutive II", relation: 'similar_to', pattern: "gaps between sorted stones" },
    { number: 453, title: "Minimum Moves to Equal Array Elements", relation: 'similar_to', pattern: "count moves from differences" },
  ],
  code: python,
  commonChanges: [
    { name: "Minimum", text: "If either gap is at most 2, the minimum is 1 (or 0 if already consecutive), else 2." },
    { name: "Maximum", text: "The maximum is the total gap size." },
  ],
  patterns: [
    { name: "Sort three", text: "Sort the stones to make gaps." },
    { name: "Gap based", text: "Both answers depend on the two gaps." },
  ],
};
