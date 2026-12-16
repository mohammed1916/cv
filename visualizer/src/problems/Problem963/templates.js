// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Geometry",
  pattern: "Right angle at a point",
  templateName: "problem963-right-angle-at-a-point",
  title: "Minimum Area Rectangle II",
  similarProblems: [
    { number: 939, title: "Minimum Area Rectangle", relation: 'similar_to', pattern: "rectangles from points" },
    { number: 447, title: "Number of Boomerangs", relation: 'similar_to', pattern: "pair geometry with a hash" },
    { number: 149, title: "Max Points on a Line", relation: 'similar_to', pattern: "direction hashing" },
  ],
  code: python,
  commonChanges: [
    { name: "Angle test", text: "Use a dot product of zero to detect a right angle at the middle point." },
    { name: "Fourth corner", text: "Compute the fourth corner by vector addition and look it up." },
  ],
  patterns: [
    { name: "Three points then the fourth", text: "Two arms and a right angle fix the last corner." },
    { name: "Point set", text: "Keep points in a set for constant-time lookups." },
  ],
};
