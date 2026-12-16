// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 178, title: "Rank Scores", relation: "similar_to", pattern: "window ordering" },
  { number: 182, title: "Duplicate Emails", relation: "similar_to", pattern: "group rows by a key" },
  { number: 128, title: "Longest Consecutive Sequence", relation: "similar_to", pattern: "runs of consecutive values" },
];

export const template = {
  category: "SQL windows",
  pattern: "Lead or self join",
  templateName: "consecutive-rows",
  title: "Consecutive Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Run length", text: "Change the number of joined rows to find longer runs." },
    { name: "Gaps in ids", text: "Use a row number instead of id if ids may skip." },
  ],
  patterns: [
    { name: "Three-way self join", text: "Join the table to itself on id plus one and id plus two." },
    { name: "Distinct result", text: "Return each repeated value once." },
  ],
};
