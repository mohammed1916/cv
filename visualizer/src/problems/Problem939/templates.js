// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Diagonal corner lookup",
  templateName: "problem939-diagonal-corner-lookup",
  title: "Minimum Area Rectangle",
  similarProblems: [
    { number: 963, title: "Minimum Area Rectangle II", relation: 'similar_to', pattern: "rectangles from point pairs" },
    { number: 447, title: "Number of Boomerangs", relation: 'similar_to', pattern: "hash counts of distances" },
    { number: 149, title: "Max Points on a Line", relation: 'similar_to', pattern: "hash points by direction" },
  ],
  code: python,
  commonChanges: [
    { name: "Axis rule", text: "Dropping the axis-aligned condition means checking dot products instead of equal coordinates." },
    { name: "Area", text: "Track the smallest product of the two side lengths." },
  ],
  patterns: [
    { name: "Pair as diagonal", text: "Two points with different x and y can be opposite corners." },
    { name: "Set lookup", text: "Check the other two corners with one set lookup each." },
  ],
};
