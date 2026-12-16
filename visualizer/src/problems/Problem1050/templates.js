// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Group and count",
  templateName: "problem1050-group-and-count",
  title: "Actors and directors who cooperated three times",
  similarProblems: [
    { number: 1076, title: "Project Employees II", relation: 'similar_to', pattern: "group and filter by count" },
    { number: 596, title: "Classes More Than 5 Students", relation: 'similar_to', pattern: "group and filter by count" },
  ],
  code: python,
  commonChanges: [
    { name: "Threshold", text: "Change the HAVING number to change how many times they must work together." },
    { name: "Group keys", text: "Add or remove columns in GROUP BY to change what counts as a pair." },
  ],
  patterns: [
    { name: "Group by pair", text: "Group by the two columns together and count rows." },
    { name: "HAVING filter", text: "Use HAVING to filter groups after counting." },
  ],
};
