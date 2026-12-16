// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Keep every left row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: "similar_to", pattern: "left join that keeps unmatched rows" },
  { number: 577, title: "Employee Bonus", relation: "similar_to", pattern: "left join with a null test" },
  { number: 183, title: "Customers Who Never Order", relation: "similar_to", pattern: "find rows without a partner" },
];

export const template = {
  category: "SQL Left Join",
  pattern: "Keep every left row",
  templateName: "keep-every-left-row",
  title: "Replace Employee ID With The Unique Identifier",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Join type", text: "Use an inner join to hide rows with no match." },
    { name: "Columns", text: "Select other fields from either table." },
  ],
  patterns: [
    { name: "Null on no match", text: "Missing partners appear as null." },
    { name: "Join key", text: "Match on the id column." },
  ],
};
