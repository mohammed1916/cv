import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Stack",
  pattern: "Stack approach",
  templateName: "build-binary-expression-tree-from-infix-expression",
  title: "Build Binary Expression Tree From Infix Expression",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Build Binary Expression Tree From Infix Expression", text: "Shunting-yard style scan: numbers become leaves, operators wait on a stack until precedence says to combine, and parentheses act as barriers." }],
};
