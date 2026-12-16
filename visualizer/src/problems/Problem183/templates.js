// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: "similar_to", pattern: "left join keeps unmatched rows" },
  { number: 181, title: "Employees Earning More Than Their Managers", relation: "similar_to", pattern: "join on keys" },
  { number: 182, title: "Duplicate Emails", relation: "similar_to", pattern: "group rows by a key" },
];

export const template = {
  category: "SQL joins",
  pattern: "Anti-join",
  templateName: "anti-join",
  title: "Customers Who Never Order",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Method", text: "Use left join with a null test, not in, or not exists; they give the same rows here." },
    { name: "Nulls", text: "not in fails when the list holds a null, so prefer not exists." },
  ],
  patterns: [
    { name: "Missing partner", text: "Rows with no partner stay after the left join and are tested for null." },
    { name: "Keep one table", text: "Only customer columns are returned." },
  ],
};
