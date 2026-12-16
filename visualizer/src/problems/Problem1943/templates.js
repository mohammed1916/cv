// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sweep boundaries and keep a running sum of covering colours.
import { python } from './algorithm';

const SIMILAR = [
  { number: 218, title: "The Skyline Problem", relation: 'similar_to', pattern: "sweep over interval boundaries" },
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "combines overlapping segments" },
];

export const template = {
  category: "Sweep line",
  pattern: "Difference array over boundaries",
  templateName: "boundary-sweep-sum",
  title: "Mixed colour segments",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different mix", text: "Replace sum with maximum by using a multiset at each boundary." },
    { name: "Output form", text: "Merge neighbouring pieces with equal sums, or keep them split." },
  ],
  patterns: [
    { name: "Boundary events", text: "Only start and end points change the total." },
    { name: "Skip empty", text: "A zero count means no colour is painted there." },
  ],
};
