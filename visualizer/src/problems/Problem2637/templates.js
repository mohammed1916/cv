import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "JavaScript",
  pattern: "JavaScript approach",
  templateName: "promise-time-limit",
  title: "Promise Time Limit",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Promise Time Limit", text: "Race a task against a limit timer: the result wins if it finishes in time, otherwise the limit rejects." }],
};
