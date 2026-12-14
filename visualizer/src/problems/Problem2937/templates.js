import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "make-three-strings-equal",
  title: "Make Three Strings Equal",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Make Three Strings Equal", text: "Each operation deletes the last letter of one string. The strings can only meet on a shared prefix, so the cost follows from its length." }],
};
