// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: "similar_to", pattern: "join two tables on a key" },
  { number: 182, title: "Duplicate Emails", relation: "similar_to", pattern: "group rows by a key" },
  { number: 183, title: "Customers Who Never Order", relation: "similar_to", pattern: "anti-join for missing matches" },
];

export const template = {
  category: "SQL joins",
  pattern: "Self join",
  templateName: "self-join",
  title: "Employees Earning More Than Their Managers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Comparison", text: "Change the salary test to another rule such as equal pay." },
    { name: "Hierarchy depth", text: "Use a recursive query to go beyond one manager level." },
  ],
  patterns: [
    { name: "Two aliases", text: "The same table appears twice, once as employee and once as manager." },
    { name: "Join on manager id", text: "Match the manager id to the id of the other alias." },
  ],
};
