// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 228, title: "Summary Ranges", relation: "similar_to", pattern: "group runs into ranges" },
  { number: 56, title: "Merge Intervals", relation: "similar_to", pattern: "combine intervals in order" },
  { number: 57, title: "Insert Interval", relation: "similar_to", pattern: "add an interval to a sorted list" },
];

export const template = {
  category: "Interval scan",
  pattern: "Gaps between neighbours",
  templateName: "missing-ranges-gaps",
  title: "Missing Ranges",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Format", text: "Print a single value or a start-end pair for each gap." },
    { name: "Bounds", text: "Treat lower minus one and upper plus one as virtual neighbours." },
  ],
  patterns: [
    { name: "Virtual neighbours", text: "Pretend values just outside the bounds exist to handle the edges." },
    { name: "One pass", text: "Each gap is found in a single left-to-right scan." },
  ],
};
