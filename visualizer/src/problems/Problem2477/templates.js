import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-fuel-cost-to-report-to-the-capital",
  title: "Minimum Fuel Cost to Report to the Capital",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Fuel Cost to Report to the Capital", text: "Each city sends its subtree of people upward in cars holding a fixed number of seats, so every edge costs the ceiling of its subtree size over the seats." }],
};
