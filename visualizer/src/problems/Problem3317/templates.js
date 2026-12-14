import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "find-the-number-of-possible-ways-for-an-event",
  title: "Find the Number of Possible Ways for an Event",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find the Number of Possible Ways for an Event", text: "Group performers into used stages with Stirling numbers, give the groups distinct stages, and score each used stage." }],
};
