// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Grid DP with 2D prefix counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: 'similar_to', pattern: "a 2D prefix table for fast region counts" },
  { number: 221, title: "Maximal Square", relation: 'similar_to', pattern: "a grid DP over sub-rectangles" },
  { number: 62, title: "Unique Paths", relation: 'similar_to', pattern: "counting ways through a grid" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Grid DP with 2D prefix counts",
  templateName: "grid-cut-dp",
  title: "Number of Ways of Cutting a Pizza",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different test", text: "Change the apple test to another region property." },
    { name: "Count only", text: "Return only whether any valid cut exists." },
  ],
  patterns: [
    { name: "Suffix counts", text: "Counts for bottom-right regions answer each test quickly." },
    { name: "State is a corner", text: "The remaining pizza is fixed by one corner and the pieces left." },
  ],
};
