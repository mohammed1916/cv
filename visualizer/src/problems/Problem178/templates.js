// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 177, title: "Nth Highest Salary", relation: "similar_to", pattern: "pick one rank" },
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "dense rank per group" },
  { number: 180, title: "Consecutive Numbers", relation: "similar_to", pattern: "window functions over ordered rows" },
];

export const template = {
  category: "SQL ranking",
  pattern: "Dense rank window",
  templateName: "dense-rank",
  title: "Rank Scores",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Gaps", text: "Use rank instead of dense rank to leave gaps after ties." },
    { name: "Groups", text: "Partition by a column to rank within each group." },
  ],
  patterns: [
    { name: "Ordered window", text: "The window orders rows and assigns ranks in one pass." },
    { name: "Count distinct above", text: "Without windows, count distinct larger scores plus one." },
  ],
};
