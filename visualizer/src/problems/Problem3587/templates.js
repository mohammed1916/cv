// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Count the two starts",
  templateName: "minimum-adjacent-swaps-to-alternate-parity",
  title: "Minimum Adjacent Swaps to Alternate Parity",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Count the two starts", text: "Count the even and odd values, and compute the swap cost for starting with an even value and for starting with an odd value." },
  ],
};
