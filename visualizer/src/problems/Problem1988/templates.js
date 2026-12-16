// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check how many students meet each score for the school capacity.
import { python } from './algorithm';

const SIMILAR = [
  { number: 176, title: "Second Highest Salary", relation: 'similar_to', pattern: "rank-based selection" },
  { number: 184, title: "Department Highest Salary", relation: 'similar_to', pattern: "group-wise choice" },
];

export const template = {
  category: "Sorting and grouping",
  pattern: "Cumulative count at a score",
  templateName: "score-capacity-cutoff",
  title: "Cutoff score per school",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other direction", text: "Switch to the lowest score that fits." },
    { name: "Ties", text: "Decide how equal scores are handled." },
  ],
  patterns: [
    { name: "Sort scores", text: "Order scores from high to low." },
    { name: "Running total", text: "Add counts until the capacity." },
  ],
};
