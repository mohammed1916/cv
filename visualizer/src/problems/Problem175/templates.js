// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 183, title: "Customers Who Never Order", relation: "similar_to", pattern: "left join and keep unmatched rows" },
  { number: 181, title: "Employees Earning More Than Their Managers", relation: "similar_to", pattern: "self join on keys" },
  { number: 182, title: "Duplicate Emails", relation: "similar_to", pattern: "group rows by a key" },
];

export const template = {
  category: "SQL joins",
  pattern: "Left join",
  templateName: "left-join",
  title: "Combine Two Tables",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Keep both sides", text: "Use a full join to keep unmatched rows from the right table too." },
    { name: "Only matches", text: "Use an inner join to drop people without an address." },
  ],
  patterns: [
    { name: "Keep the left table", text: "Every left row appears once with nulls when no right row matches." },
    { name: "Join on the key", text: "The match is made on the shared id column." },
  ],
};
