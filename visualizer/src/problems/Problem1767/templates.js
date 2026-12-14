// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Recursive expansion",
  templateName: "find-the-subtasks-that-did-not-execute",
  title: "Find the Subtasks That Did Not Execute",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Recursive expansion", text: "Expand each task into its subtasks with a recursive query, then exclude those that ran." },
  ],
};
