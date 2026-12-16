// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Largest gap after sort.
import { python } from './algorithm';

const SIMILAR = [
  { number: 164, title: "Maximum Gap", relation: 'similar_to', pattern: "the largest gap between sorted values" },
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "an area from width and height" },
];

export const template = {
  category: "Sorting",
  pattern: "Largest gap after sort",
  templateName: "largest-gap",
  title: "Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Modulus", text: "Apply the modulus after the multiply." },
    { name: "Smallest piece", text: "Use the smallest gaps for the minimum piece." },
  ],
  patterns: [
    { name: "Add the edges", text: "Include zero and the full length before sorting." },
    { name: "Gaps are independent", text: "The best height and width combine freely." },
  ],
};
