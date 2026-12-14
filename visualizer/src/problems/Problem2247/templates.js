// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Bitmask dynamic programming over visited cities",
  templateName: "maximum-cost-of-trip-with-k-highways",
  title: "Maximum Cost of Trip With K Highways",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Bitmask dynamic programming over visited cities", text: "dp[mask][v] holds the best cost of a trip that visits exactly the cities in the mask and ends at v." },
  ],
};
