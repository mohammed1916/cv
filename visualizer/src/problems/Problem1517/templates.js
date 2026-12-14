import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "find-users-with-valid-e-mails",
  title: "Find Users With Valid E-Mails",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find Users With Valid E-Mails", text: "teaching version: keep users whose mail has a letter-first prefix of letters, digits, underscore, period or hyphen, followed by exactly @leetcode.com. Case rules are a teaching choice; sample tables are invented." }],
};
