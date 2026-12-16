// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: row pair overlap.
import { python } from './algorithm'

const SIMILAR = [
  { number: 221, title: "Maximal Square", relation: 'similar_to', pattern: "same row pair overlap idea" },
  { number: 85, title: "Maximal Rectangle", relation: 'similar_to', pattern: "same row pair overlap idea" },
];

export const template = {
  category: "Counting",
  pattern: "Row pair overlap",
  templateName: "row-pair-combinations",
  title: "Number Of Corner Rectangles",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pair counting", text: "Add choose-two of the shared count for each row pair." },
    { name: "Orientation", text: "Pair columns instead when rows are many." },
  ],
  patterns: [
    { name: "Shared columns", text: "Count positions where both rows are one." },
    { name: "Combinations", text: "Turn a count into pairs with c times c minus one over two." },
  ],
};
