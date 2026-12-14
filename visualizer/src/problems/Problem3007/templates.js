// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Binary search with bit counting",
  templateName: "maximum-number-that-sum-of-the-prices-is-less-than-or-equal-to-k",
  title: "Maximum Number That Sum of the Prices Is Less Than or Equal to K",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Binary search with bit counting", text: "Binary search on the answer and count the set bits at the selected positions in closed form." },
  ],
};
