// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Histogram heights per row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 85, title: "Maximal Rectangle", relation: 'similar_to', pattern: "heights built row by row" },
  { number: 221, title: "Maximal Square", relation: 'similar_to', pattern: "a grid DP over ones" },
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "a stack over bar heights" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Histogram heights per row",
  templateName: "row-histogram",
  title: "Count Submatrices With All Ones",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Largest area", text: "Track the biggest area instead of the count." },
    { name: "Squares only", text: "Count only squares with a min of neighbours." },
  ],
  patterns: [
    { name: "Heights per row", text: "Accumulate consecutive ones in each column." },
    { name: "Stack of bars", text: "A stack finds how far each height extends." },
  ],
};
