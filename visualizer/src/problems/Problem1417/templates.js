// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Interleave two groups.
import { python } from './algorithm';

const SIMILAR = [
  { number: 767, title: "Reorganize String", relation: "similar_to", pattern: "alternate to avoid equal neighbors" },
  { number: 1370, title: "Increasing Decreasing String", relation: "similar_to", pattern: "build a string from groups" },
  { number: 75, title: "Sort Colors", relation: "similar_to", pattern: "separate items into groups" },
];

export const template = {
  category: "Two Piles",
  pattern: "Interleave two groups",
  templateName: "interleave-two-groups",
  title: "Reformat The String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Groups", text: "Interleave three groups with a heap." },
    { name: "Start", text: "Begin with the larger group." },
  ],
  patterns: [
    { name: "Count check", text: "Counts may differ by at most one." },
    { name: "Alternate", text: "Take from each pile in turn." },
  ],
};
