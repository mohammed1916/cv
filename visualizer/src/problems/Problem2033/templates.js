// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check remainders, then use the median.
import { python } from './algorithm';

const SIMILAR = [
  { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: 'similar_to', pattern: "median target" },
  { number: 453, title: "Minimum Moves to Equal Array Elements", relation: 'similar_to', pattern: "equalising values" },
];

export const template = {
  category: "Median",
  pattern: "Median target",
  templateName: "median-target",
  title: "Uni-value grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Step size", text: "Change x." },
    { name: "Mean target", text: "Not optimal for sums of distances." },
  ],
  patterns: [
    { name: "Same remainder", text: "Required for success." },
    { name: "Sort values", text: "Median from sorted list." },
  ],
};
