import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "find-students-with-study-spiral-pattern",
  title: "Find Students with Study Spiral Pattern",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find Students with Study Spiral Pattern", text: "Look for a repeating three-subject cycle in each student’s sessions and report the longest spiral." }],
};
