// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Filter then group",
  templateName: "problem1113-filter-then-group",
  title: "Reported posts",
  similarProblems: [
    { number: 1084, title: "Sales Analysis III", relation: 'similar_to', pattern: "group and filter" },
    { number: 1107, title: "New Users Daily Count", relation: 'similar_to', pattern: "group by date" },
  ],
  code: python,
  commonChanges: [
    { name: "Reason", text: "Change the action or extra value." },
    { name: "Distinct", text: "Count distinct posts, not rows." },
  ],
  patterns: [
    { name: "Where then group", text: "Filter rows before grouping." },
    { name: "Count distinct", text: "Avoid counting a post twice." },
  ],
};
