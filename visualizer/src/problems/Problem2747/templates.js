// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sort and sliding window",
  templateName: "count-zero-request-servers",
  title: "Count Zero Request Servers",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Sort and sliding window", text: "Sort requests and queries, then count distinct servers within each window." },
  ],
};
