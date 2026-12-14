// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Track odd and even subset counts",
  templateName: "number-of-subsequences-with-odd-sum",
  title: "Number of Subsequences with Odd Sum",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Track odd and even subset counts", text: "Each new element either leaves every subset as it is or pairs with each one; an odd element swaps the odd and even counts, an even element doubles both." },
  ],
};
