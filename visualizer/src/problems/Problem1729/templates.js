// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Group and count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 596, title: "Classes More Than 5 Students", relation: 'similar_to', pattern: "group and count" },
  { number: 1693, title: "Daily Leads and Partners", relation: 'similar_to', pattern: "group by aggregates" },
];

export const template = {
  category: "Database",
  pattern: "Group and count",
  templateName: 'problem1729-main',
  title: "Find Followers Count",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Aggregation", text: "Count distinct followers." },
    { name: "Order", text: "Order by another column." },
  ],
  patterns: [
    { name: "Group by user", text: "One row per user." },
    { name: "Count rows", text: "Count follower rows." },
  ],
};
