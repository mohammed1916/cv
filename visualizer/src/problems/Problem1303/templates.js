// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Window count per group",
  templateName: "problem1303-main",
  title: "Find the Team Size",
  similarProblems: [
    {
      "number": 1633,
      "title": "Percentage of Users Attended a Contest",
      "relation": "similar_to",
      "pattern": "count and group"
    },
    {
      "number": 1280,
      "title": "Students and Examinations",
      "relation": "similar_to",
      "pattern": "join and count"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Join version", text: "Join to a grouped count of each team." },
    { name: "Other window", text: "Use a different window function such as a rank." },
  ],
  patterns: [
    { name: "Window count", text: "COUNT over a partition attaches the group size to each row." },
    { name: "Group then join", text: "Aggregate first then join back." },
  ],
};
