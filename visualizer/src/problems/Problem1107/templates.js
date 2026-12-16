// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Min per user then group",
  templateName: "problem1107-min-per-user-then-group",
  title: "New users daily count",
  similarProblems: [
    { number: 1097, title: "Game Play Analysis V", relation: 'similar_to', pattern: "first login then retention" },
    { number: 511, title: "Game Play Analysis I", relation: 'similar_to', pattern: "first date per player" },
  ],
  code: python,
  commonChanges: [
    { name: "Window", text: "Filter dates by a range." },
    { name: "Count", text: "Use COUNT DISTINCT on user ids." },
  ],
  patterns: [
    { name: "Min date", text: "Find the first date per user." },
    { name: "Group by date", text: "Count users per first date." },
  ],
};
