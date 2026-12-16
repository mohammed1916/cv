// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: difference counts.
import { python } from './algorithm'

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: 'similar_to', pattern: "same difference counts idea" },
  { number: 729, title: "My Calendar I", relation: 'similar_to', pattern: "same difference counts idea" },
];

export const template = {
  category: "Sweep line",
  pattern: "Difference counts",
  templateName: "event-sweep-max-overlap",
  title: "My Calendar III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Data structure", text: "Use a sorted map of events or a segment tree for large coordinates." },
    { name: "Running maximum", text: "Update the answer after each booking." },
  ],
  patterns: [
    { name: "Event deltas", text: "A start is plus one and an end is minus one." },
    { name: "Sorted order", text: "Walk events by time and accumulate." },
  ],
};
