// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 176, title: "Second Highest Salary", relation: "similar_to", pattern: "n equals two" },
  { number: 178, title: "Rank Scores", relation: "similar_to", pattern: "dense ranking" },
  { number: 184, title: "Department Highest Salary", relation: "similar_to", pattern: "top value per group" },
];

export const template = {
  category: "SQL ranking",
  pattern: "Distinct order with offset n-1",
  templateName: "nth-highest-offset",
  title: "Nth Highest Salary",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Group", text: "Add a partition to rank within each group." },
    { name: "Ties", text: "Dense ranking keeps tied values on one rank." },
  ],
  patterns: [
    { name: "Dense rank", text: "Equal values share a rank and the next rank has no gap." },
    { name: "Offset n minus one", text: "Skip the first n minus one distinct values." },
  ],
};
