// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Average then compare",
  templateName: "problem1126-average-then-compare",
  title: "Active businesses",
  similarProblems: [
    { number: 1321, title: "Restaurant Growth", relation: 'similar_to', pattern: "aggregate in SQL then compare" },
    { number: 1204, title: "Last Person to Fit in the Bus", relation: 'similar_to', pattern: "running totals in SQL" },
  ],
  code: python,
  commonChanges: [
    { name: "Threshold", text: "Change how many types must pass." },
    { name: "Strictness", text: "Use above or at least the average." },
  ],
  patterns: [
    { name: "Subquery average", text: "Compute per type averages in a subquery." },
    { name: "Join and count", text: "Join and count qualifying types." },
  ],
};
