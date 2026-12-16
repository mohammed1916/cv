import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Prefix GCDs paired from both ends",
  templateName: "sum-of-gcd-of-formed-pairs",
  title: "Sum of GCD of Formed Pairs",
  similarProblems: [
    { number: 1979, title: "Find Greatest Common Divisor of Array", relation: "similar_to", pattern: "compute a GCD with the Euclidean algorithm" },
    { number: 2447, title: "Number of Subarrays With GCD Equal to K", relation: "similar_to", pattern: "running GCD over prefixes or windows" },
  ],
  code: python,
  commonChanges: [
    { name: "Other pairing", text: "Pair neighbours after sorting instead of smallest with largest." },
    { name: "LCM instead of GCD", text: "Swap the GCD for an LCM when the statement forms pairs by multiples." },
    { name: "Running minimum", text: "Replace the prefix maximum with the prefix minimum for a mirrored rule." },
  ],
  patterns: [
    { name: "Prefix maximum", text: "Each position uses the largest value seen so far when forming its GCD." },
    { name: "Pair inward", text: "After sorting, pair the smallest with the largest and move both pointers in." },
  ],
};
