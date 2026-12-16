// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Interval DP over polygons",
  templateName: "problem1039-interval-dp-over-polygons",
  title: "Minimum Score Triangulation of Polygon",
  similarProblems: [
    { number: 1000, title: "Minimum Cost to Merge Stones", relation: 'similar_to', pattern: "interval DP" },
    { number: 312, title: "Burst Balloons", relation: 'similar_to', pattern: "choose the last item in an interval" },
  ],
  code: python,
  commonChanges: [
    { name: "Triangle score", text: "Multiply the three corner values." },
    { name: "Base", text: "Fewer than three vertices cost nothing." },
  ],
  patterns: [
    { name: "Apex on the base edge", text: "Choose the third vertex of the triangle on edge (i, j)." },
    { name: "Split", text: "The two sides become smaller polygons." },
  ],
};
