// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Group the rows and fill each cell of the grid with its count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 596, title: "Classes More Than 5 Students", relation: 'similar_to', pattern: "group and count" },
  { number: 182, title: "Duplicate Emails", relation: 'similar_to', pattern: "group and filter by count" },
];

export const template = {
  category: "Group by",
  pattern: "Cross grid of counts",
  templateName: "cross-group-count",
  title: "Experiments per platform and name",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Filter", text: "Keep only combinations above a count." },
    { name: "Extra dimension", text: "Add another grouping key." },
  ],
  patterns: [
    { name: "Pair key", text: "Use the pair as a map key." },
    { name: "Zero cells", text: "Missing pairs still need a zero." },
  ],
};
