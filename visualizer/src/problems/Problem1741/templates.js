// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Group and sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1484, title: "Group Sold Products By The Date", relation: 'similar_to', pattern: "group by date" },
  { number: 1693, title: "Daily Leads and Partners", relation: 'similar_to', pattern: "group by aggregates" },
];

export const template = {
  category: "Database",
  pattern: "Group and sum",
  templateName: 'problem1741-main',
  title: "Find Total Time Spent by Each Employee",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Sum", text: "Sum a different expression." },
    { name: "Group", text: "Group by another key." },
  ],
  patterns: [
    { name: "Group by two keys", text: "Employee and day." },
    { name: "Expression sum", text: "out - in." },
  ],
};
