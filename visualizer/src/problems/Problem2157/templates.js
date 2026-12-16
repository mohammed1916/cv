// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Group strings whose letter sets differ by adding, deleting or replacing one letter, and count the groups.
import { python } from './algorithm';

const SIMILAR = [
  { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "connected components" },
  { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "union-find merging" },
  { number: 990, title: "Satisfiability of Equality Equations", relation: 'similar_to', pattern: "union equal items" },
];

export const template = {
  category: "Union-Find",
  pattern: "Bitmask neighbours",
  templateName: "mask-union-find",
  title: "Groups of Strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Edit distance", text: "Allow a different edit rule." },
    { name: "Group count only", text: "Skip the largest size." },
  ],
  patterns: [
    { name: "Bitmask per word", text: "One bit per letter makes edits one bit changes." },
    { name: "Union neighbours", text: "Merge each mask with its edits that exist." },
  ],
};
