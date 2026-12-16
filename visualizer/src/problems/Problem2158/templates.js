// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Report how much new length each day's painting adds, ignoring parts that are already painted.
import { python } from './algorithm';

const SIMILAR = [
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "merge overlapping segments" },
  { number: 57, title: "Insert Interval", relation: 'similar_to', pattern: "add a segment to a set" },
  { number: 715, title: "Range Module", relation: 'similar_to', pattern: "track covered ranges" },
];

export const template = {
  category: "Intervals",
  pattern: "Painted segments set",
  templateName: "painted-intervals",
  title: "Amount of New Area Painted Each Day",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count cells", text: "Mark individual cells." },
    { name: "Large range", text: "Use a sorted map of boundaries." },
  ],
  patterns: [
    { name: "Skip painted", text: "Jump past parts already covered." },
    { name: "Add only new", text: "Count only the uncovered length." },
  ],
};
