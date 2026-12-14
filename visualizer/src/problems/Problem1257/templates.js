import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "smallest-common-region",
  title: "Smallest Common Region",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Smallest Common Region", text: "Mark the chain of regions above one name, then climb from the other name until it lands on a marked region." }],
};
