import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "total-characters-in-string-after-transformations-ii",
  title: "Total Characters in String After Transformations II",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Total Characters in String After Transformations II", text: "Each letter expands into the next nums letters, so the counts follow a 26 by 26 transition table that is raised to the power t by repeated squaring." }],
};
