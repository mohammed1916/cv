import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Concurrency",
  pattern: "Concurrency approach",
  templateName: "building-h2o",
  title: "Building H2O",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Building H2O", text: "Release hydrogen and oxygen threads in groups of two H and one O, so each group forms one water molecule." }],
};
