// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3256, title: "Maximum Value Sum by Placing Three Rooks I", relation: "similar_to", pattern: "same task with smaller input" },
  { number: 51, title: "N-Queens", relation: "similar_to", pattern: "placing pieces so lines do not repeat" },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-value-sum-by-placing-three-rooks-ii",
  title: "Maximum Value Sum by Placing Three Rooks II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rook count", text: "Change the number of rooks; the candidate count per row grows with it." },
    { name: "Top candidates", text: "Keep the top few values of each row, since a rook only needs one of them." },
    { name: "Different attack", text: "Add diagonal blocking for bishops, and the check changes." },
  ],
  patterns: [
    { name: "Top three per row", text: "Keep the three best cells of each row, because other cells are never needed." },
    { name: "Distinct columns", text: "Choose three rows whose chosen columns differ." },
  ],
};
