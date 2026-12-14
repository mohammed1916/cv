// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "SQL anti-join",
  templateName: "sellers-with-no-sales",
  title: "Sellers With No Sales",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "SQL anti-join", text: "Keep sellers with no sales rows in the year, using a left join or a not-exists test." },
  ],
};
