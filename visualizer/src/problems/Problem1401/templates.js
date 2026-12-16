// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Closest point on a box.
import { python } from './algorithm';

const SIMILAR = [
  { number: 836, title: "Rectangle Overlap", relation: "similar_to", pattern: "overlap test for boxes" },
  { number: 223, title: "Rectangle Area", relation: "similar_to", pattern: "rectangle geometry" },
  { number: 478, title: "Generate Random Point in a Circle", relation: "similar_to", pattern: "circle geometry" },
];

export const template = {
  category: "Geometry",
  pattern: "Closest point on a box",
  templateName: "closest-point-on-a-box",
  title: "Circle and Rectangle Overlapping",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Shape", text: "Use another shape; the closest point changes." },
    { name: "Return", text: "Return the distance instead of a yes or no." },
  ],
  patterns: [
    { name: "Clamp", text: "Limit each coordinate to the rectangle sides." },
    { name: "Compare squares", text: "Avoid roots by comparing squared values." },
  ],
};
