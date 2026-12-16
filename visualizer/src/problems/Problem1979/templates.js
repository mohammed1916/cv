// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the minimum and maximum, then run Euclid's steps.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1071, title: "Greatest Common Divisor of Strings", relation: 'similar_to', pattern: "GCD logic" },
  { number: 2447, title: "Number of Subarrays With GCD Equal to K", relation: 'similar_to', pattern: "GCD over values" },
];

export const template = {
  category: "Number theory",
  pattern: "Euclid on extremes",
  templateName: "euclid-min-max",
  title: "GCD of smallest and largest",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "GCD of all", text: "Fold GCD across the whole array." },
    { name: "LCM", text: "Use gcd to find the lcm of the extremes." },
  ],
  patterns: [
    { name: "Remainder loop", text: "Replace a pair by b and a mod b." },
    { name: "Find extremes", text: "One pass finds min and max." },
  ],
};
