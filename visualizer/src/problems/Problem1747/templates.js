// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Self join on sessions",
  templateName: "leetflex-banned-accounts",
  title: "Leetflex Banned Accounts",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Self join on sessions", text: "Self join the login sessions and flag accounts with overlapping sessions on different IPs." },
  ],
};
