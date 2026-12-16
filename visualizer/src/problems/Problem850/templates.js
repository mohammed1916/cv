// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 218, title: "The Skyline Problem", relation: 'similar_to', pattern: "sweep over sorted x edges" },
  { number: 223, title: "Rectangle Area", relation: 'similar_to', pattern: "area of overlapping rectangles" },
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "merge ranges along one axis" },
];

export const template = {
  category: "Sweep line",
  pattern: "Slabs between edges",
  templateName: "rectangle-area-ii",
  title: "Rectangle Area II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Axis choice", text: "Sweep over x and merge on y, or the reverse." },
    { name: "Modulus", text: "Reduce the total modulo 10^9 + 7." },
  ],
  patterns: [
    { name: "Sorted edges", text: "Each pair of adjacent x values is a slab." },
    { name: "Merged width", text: "Merge the y intervals active in the slab, then multiply by its width." },
  ],
};
