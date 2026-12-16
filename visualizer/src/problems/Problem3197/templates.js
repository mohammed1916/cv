// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3195, title: "Find the Minimum Area to Cover All Ones I", relation: "similar_to", pattern: "bounding box of ones in a grid" },
  { number: 85, title: "Maximal Rectangle", relation: "similar_to", pattern: "rectangles over the ones of a grid" },
];

export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "find-the-minimum-area-to-cover-all-ones-ii",
  title: "Find the Minimum Area to Cover All Ones II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rectangle count", text: "Change from three rectangles to another count; the split cases grow with it." },
    { name: "Overlap rule", text: "Allow overlap, and the split into parts no longer needs to be disjoint." },
    { name: "Cost", text: "Measure perimeter or another cost instead of area." },
  ],
  patterns: [
    { name: "Bounding box", text: "The smallest box over the ones in a region is found from the min and max rows and columns." },
    { name: "Try the splits", text: "Split the grid with two cuts in every arrangement and add the three box areas." },
    { name: "Empty region", text: "A region with no ones costs zero." },
  ],
};
