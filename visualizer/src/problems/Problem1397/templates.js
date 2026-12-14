import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "find-all-good-strings",
  title: "Find All Good Strings",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find All Good Strings", text: "Count strings between s1 and s2 that avoid evil by tracking the KMP match length and whether the prefix still ties to either bound." }],
};
