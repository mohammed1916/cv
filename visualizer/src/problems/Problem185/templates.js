// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 184, title: "Department Highest Salary", relation: "similar_to", pattern: "top one per department" },
  { number: 178, title: "Rank Scores", relation: "similar_to", pattern: "dense rank" },
  { number: 177, title: "Nth Highest Salary", relation: "similar_to", pattern: "one rank across the table" },
];

export const template = {
  category: "SQL ranking",
  pattern: "Dense rank per group",
  templateName: "dept-top-three",
  title: "Department Top Three Salaries",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cutoff", text: "Change three to another rank limit." },
    { name: "Ranking style", text: "Use rank or row number if ties should count differently." },
  ],
  patterns: [
    { name: "Partition", text: "The rank restarts inside each department." },
    { name: "Filter after ranking", text: "Apply the cutoff in an outer query." },
  ],
};
