// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count how many starting values keep every hidden value within the lower and upper bounds.
import { python } from './algorithm';

const SIMILAR = [
  { number: 303, title: "Range Sum Query - Immutable", relation: 'similar_to', pattern: "prefix sums" },
  { number: 525, title: "Contiguous Array", relation: 'similar_to', pattern: "prefix balance" },
  { number: 1732, title: "Find the Highest Altitude", relation: 'similar_to', pattern: "running sum of gains" },
];

export const template = {
  category: "Prefix sums",
  pattern: "Spread of prefix sums",
  templateName: "prefix-spread",
  title: "Count the Hidden Sequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "No upper bound", text: "Count only the lower bound limit." },
    { name: "Return the sequence", text: "Construct one valid start instead of counting." },
  ],
  patterns: [
    { name: "Prefix range", text: "Track the minimum and maximum prefix." },
    { name: "Fit the range", text: "Count starts that fit the spread inside the limits." },
  ],
};
