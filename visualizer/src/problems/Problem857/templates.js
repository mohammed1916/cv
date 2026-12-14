import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-cost-to-hire-k-workers",
  title: "Minimum Cost to Hire K Workers",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Cost to Hire K Workers", text: "Sort by wage-to-quality ratio and keep the k smallest qualities in a max-heap." }],
};
