// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Union Find",
  pattern: "Union then check",
  templateName: "problem990-union-then-check",
  title: "Satisfiability of Equality Equations",
  similarProblems: [
    { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "merge groups" },
    { number: 721, title: "Accounts Merge", relation: 'similar_to', pattern: "group by shared items" },
    { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "union find groups" },
  ],
  code: python,
  commonChanges: [
    { name: "Order", text: "Process all equalities first, then check each inequality." },
    { name: "Names", text: "Map each variable to an index first." },
  ],
  patterns: [
    { name: "Group by equality", text: "Union two variables for each equality." },
    { name: "Check inequalities", text: "An inequality fails if both sides share a root." },
  ],
};
