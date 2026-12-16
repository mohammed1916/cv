// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Join, group, sort.
import { python } from './algorithm';

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: "similar_to", pattern: "left join" },
  { number: 183, title: "Customers Who Never Order", relation: "similar_to", pattern: "users without matching rows" },
  { number: 584, title: "Find Customer Referee", relation: "similar_to", pattern: "a simple filter on a table" },
];

export const template = {
  category: "SQL Left Join",
  pattern: "Join, group, sort",
  templateName: "join-group-sort",
  title: "Top Travellers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Order", text: "Change the sort keys." },
    { name: "Zeros", text: "Use inner join to hide users with no rides." },
  ],
  patterns: [
    { name: "Null to zero", text: "Replace null totals with zero." },
    { name: "Group by user", text: "One row per user." },
  ],
};
