// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 177, title: "Nth Highest Salary", relation: "similar_to", pattern: "the same with a variable rank" },
  { number: 178, title: "Rank Scores", relation: "similar_to", pattern: "dense ranking" },
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "top ranks per group" },
];

export const template = {
  category: "SQL ranking",
  pattern: "Distinct order with offset",
  templateName: "second-highest-offset",
  title: "Second Highest Salary",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rank", text: "Change the offset to find another rank." },
    { name: "Null on missing", text: "Wrap the query so a missing value returns null." },
  ],
  patterns: [
    { name: "Distinct first", text: "Ties must collapse before choosing the rank." },
    { name: "Skip one", text: "Skip the largest and take the next row." },
  ],
};
