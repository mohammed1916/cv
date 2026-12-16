// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Try placing each task in an open session or a new one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 698, title: "Partition to K Equal Sum Subsets", relation: 'similar_to', pattern: "packs numbers into groups" },
  { number: 1723, title: "Find Minimum Time to Finish All Jobs", relation: 'similar_to', pattern: "assigns jobs to workers" },
];

export const template = {
  category: "Backtracking and bitmask",
  pattern: "Bin packing search",
  templateName: "bin-packing-search",
  title: "Minimum work sessions",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different limit", text: "Change the session capacity." },
    { name: "Mask DP", text: "Replace the search with a DP over subsets." },
  ],
  patterns: [
    { name: "Try each session", text: "Place the task in a session that fits." },
    { name: "Prune", text: "Stop when a branch cannot beat the best." },
  ],
};
