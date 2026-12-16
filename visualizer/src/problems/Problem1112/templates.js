// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL ranking",
  pattern: "Rank in group",
  templateName: "problem1112-rank-in-group",
  title: "Highest grade for each student",
  similarProblems: [
    { number: 185, title: "Department Top Three Salaries", relation: 'similar_to', pattern: "rank within a group" },
    { number: 176, title: "Second Highest Salary", relation: 'similar_to', pattern: "pick by rank" },
  ],
  code: python,
  commonChanges: [
    { name: "Tie break", text: "Break ties on the smaller course id." },
    { name: "Top n", text: "Keep rank at most n for the top n." },
  ],
  patterns: [
    { name: "Window rank", text: "Rank per student ordered by grade desc and course." },
    { name: "Filter", text: "Keep only rank one." },
  ],
};
