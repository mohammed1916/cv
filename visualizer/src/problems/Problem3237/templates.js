import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "alt-and-tab-simulation",
  title: "Alt and Tab Simulation",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Alt and Tab Simulation", text: "Each activated window moves to the front of the switcher while every other window keeps its relative order." }],
};
