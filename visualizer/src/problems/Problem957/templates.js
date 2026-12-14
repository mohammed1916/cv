import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "General",
  pattern: "General approach",
  templateName: "prison-cells-after-n-days",
  title: "Prison Cells After N Days",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Prison Cells After N Days", text: "Simulate daily updates until a state repeats, then skip whole cycles with modular arithmetic." }],
};
