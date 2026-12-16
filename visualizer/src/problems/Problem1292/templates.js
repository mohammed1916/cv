// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix",
  pattern: "Prefix sums with growing side",
  templateName: "problem1292-main",
  title: "Maximum Side Length of a Square with Sum Less than or Equal to Threshold",
  similarProblems: [
    {
      "number": 304,
      "title": "Range Sum Query 2D - Immutable",
      "relation": "similar_to",
      "pattern": "2D prefix sums"
    },
    {
      "number": 221,
      "title": "Maximal Square",
      "relation": "similar_to",
      "pattern": "largest square in a grid"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Binary search side", text: "Because larger squares have larger sums, binary search the side." },
    { name: "Count squares", text: "Count every square whose sum fits." },
  ],
  patterns: [
    { name: "Prefix sum grid", text: "Any rectangle sum takes four lookups." },
    { name: "Grow by one", text: "Test side k plus one at each corner." },
  ],
};
