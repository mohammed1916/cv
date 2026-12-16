// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Group by with distinct.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1484, title: "Group Sold Products By The Date", relation: 'similar_to', pattern: "group and distinct aggregate" },
  { number: 596, title: "Classes More Than 5 Students", relation: 'similar_to', pattern: "group by with a count" },
];

export const template = {
  category: "Database",
  pattern: "Group by with distinct",
  templateName: 'problem1693-main',
  title: "Daily Leads and Partners",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Aggregate", text: "Use a different aggregate." },
    { name: "Group key", text: "Group by another column." },
  ],
  patterns: [
    { name: "Count distinct", text: "Avoid counting duplicates." },
    { name: "Group by two keys", text: "Date and make." },
  ],
};
