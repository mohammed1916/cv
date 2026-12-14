import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "trionic-array-i",
  title: "Trionic Array I",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Trionic Array I", text: "Find the peak-then-valley boundaries by scanning runs, then check the three segments have the required strict directions." }],
};
