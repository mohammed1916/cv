// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 63, title: "Unique Paths II", relation: 'similar_to', pattern: "paths on a grid" },
  { number: 1074, title: "Number of Submatrices That Sum to Target", relation: 'similar_to', pattern: "prefix sums on a grid" },
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: 'similar_to', pattern: "2D prefix sums" },
];

export const template = {
  category: "Prefix sum",
  pattern: "Prefix counts of 2 and 5 along lines",
  templateName: "maximum-trailing-zeros-in-a-cornered-path",
  title: "Maximum Trailing Zeros in a Cornered Path",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other factor", text: "Change the factors counted to count trailing digits in another base." },
    { name: "Straight path", text: "Include paths with no turn." },
  ],
  patterns: [
    { name: "Factor counts", text: "Trailing zeros equal the smaller of the 2-count and the 5-count." },
    { name: "Corner combine", text: "At each corner, try four arm pairings." },
  ],
};
