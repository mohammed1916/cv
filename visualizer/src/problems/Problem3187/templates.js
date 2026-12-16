// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 307, title: "Range Sum Query - Mutable", relation: "similar_to", pattern: "point updates and range sums with a Fenwick tree" },
  { number: 315, title: "Count of Smaller Numbers After Self", relation: "similar_to", pattern: "Fenwick counts built as items arrive" },
];

export const template = {
  category: "Array",
  pattern: "Fenwick tree of peak marks",
  templateName: "peaks-in-array",
  title: "Peaks in Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Valleys", text: "Mark local minimums instead of maxima by flipping the comparison." },
    { name: "Window", text: "A change at index i can alter the marks at i-1, i and i+1, so refresh exactly those three." },
    { name: "Segment tree", text: "Use a segment tree for a different range aggregate than a count." },
  ],
  patterns: [
    { name: "Local mark", text: "A position is a peak when it beats both neighbours; the two ends never are." },
    { name: "Point update", text: "An update refreshes three marks, each adjusting the tree by plus or minus one." },
    { name: "Range query", text: "Count marks strictly inside the query range, so the range ends are excluded." },
  ],
};
