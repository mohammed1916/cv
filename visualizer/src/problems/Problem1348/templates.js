// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Sorted list with binary search.
import { python } from './algorithm';

const SIMILAR = [
  { number: 981, title: "Time Based Key-Value Store", relation: "similar_to", pattern: "per-key sorted times and binary search" },
  { number: 729, title: "My Calendar I", relation: "similar_to", pattern: "ordered intervals with range checks" },
  { number: 362, title: "Design Hit Counter", relation: "similar_to", pattern: "count events inside a time window" },
];

export const template = {
  category: "Design",
  pattern: "Sorted list with binary search",
  templateName: "sorted-list-with-binary-search",
  title: "Tweet Counts Per Frequency",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Bucket size", text: "Add a new frequency by adding its length." },
    { name: "Storage", text: "Use a counter map when exact times are not needed." },
  ],
  patterns: [
    { name: "Search by bounds", text: "Two binary searches count a range in log time." },
    { name: "Per-key list", text: "Each name has its own ordered list." },
  ],
};
