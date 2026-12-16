// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Carry the best total down one row with a left and a right sweep.
import { python } from './algorithm';

const SIMILAR = [
  { number: 931, title: "Minimum Falling Path Sum", relation: 'similar_to', pattern: "best value carried from the row above" },
  { number: 64, title: "Minimum Path Sum", relation: 'similar_to', pattern: "row-by-row grid totals" },
];

export const template = {
  category: "Dynamic programming on a grid",
  pattern: "Row DP with left and right sweeps",
  templateName: "row-sweep-dp",
  title: "Maximum points with column-distance cost",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cost per move", text: "Change the distance penalty to another function of the column gap; the two sweeps then need a matching adjustment." },
    { name: "Allowed moves", text: "Limit moves to adjacent columns and the sweeps become a three-cell minimum or maximum." },
  ],
  patterns: [
    { name: "Two sweeps", text: "One pass from each side gives the best earlier cell in linear time." },
    { name: "Carry a row", text: "Only the previous row of totals is kept." },
  ],
};
