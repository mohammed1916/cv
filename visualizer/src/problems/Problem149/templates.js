// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 447, title: "Number of Boomerangs", relation: "similar_to", pattern: "count points by distance from an anchor" },
  { number: 356, title: "Line Reflection", relation: "similar_to", pattern: "group points by geometry in a hash set" },
  { number: 1232, title: "Check If It Is a Straight Line", relation: "similar_to", pattern: "test equal slopes" },
];

export const template = {
  category: "Hashing",
  pattern: "Slope buckets per anchor",
  templateName: "slope-buckets",
  title: "Max Points on a Line",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Exact slopes", text: "Use a reduced fraction or a cross product to avoid rounding." },
    { name: "Vertical lines", text: "Treat a zero x difference as its own bucket." },
  ],
  patterns: [
    { name: "Anchor and group", text: "One anchor with a map of slopes gives the best line through that anchor." },
    { name: "Reduce by gcd", text: "Reducing the slope keeps equal slopes in the same bucket." },
  ],
};
