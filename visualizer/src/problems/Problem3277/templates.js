// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1310, title: "XOR Queries of a Subarray", relation: "similar_to", pattern: "range XOR with prefix values" },
  { number: 1738, title: "Find Kth Largest XOR Coordinate Value", relation: "similar_to", pattern: "prefix XOR over a structure" },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-xor-score-subarray-queries",
  title: "Maximum XOR Score Subarray Queries",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Interval table", text: "The score of a range is the score of its left part XOR the score of its right part, so fill a table by length." },
    { name: "Best inside range", text: "Keep the best value over all sub-ranges, using the table of nested ranges." },
    { name: "Query count", text: "Answer each query by a lookup after the table is filled." },
  ],
  patterns: [
    { name: "XOR score table", text: "score[l][r] = score[l][r-1] xor score[l+1][r]." },
    { name: "Maximum over sub-ranges", text: "best[l][r] is the maximum of its own score and the best of its two smaller ranges." },
  ],
};
