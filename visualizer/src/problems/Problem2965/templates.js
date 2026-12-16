import { meta } from './meta';
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 645, title: "Set Mismatch", relation: "similar_to", pattern: "one value duplicated and one missing" },
    { number: 287, title: "Find the Duplicate Number", relation: "similar_to", pattern: "detect the repeated value" },
    { number: 448, title: "Find All Numbers Disappeared in an Array", relation: "similar_to", pattern: "find the missing values" },
  ],
  code: python,
  commonChanges: [
    { name: "Math version", text: "Use sums and sum of squares to solve both values without a table." },
    { name: "1D list", text: "Flatten the grid first; the rule is the same as for a flat list." },
  ],
  patterns: [
    { name: "Count 1 to n squared", text: "Count each value; the value counted twice repeats and the value counted zero times is missing." },
    { name: "Flatten", text: "Treat the grid as one list of n squared values." },
  ],
};
