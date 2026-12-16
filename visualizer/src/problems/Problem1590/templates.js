// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Prefix remainder map.
import { python } from './algorithm';

const SIMILAR = [
  { number: 974, title: "Subarray Sums Divisible by K", relation: 'similar_to', pattern: "prefix remainders" },
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "a map from prefix to index" },
  { number: 523, title: "Continuous Subarray Sum", relation: 'similar_to', pattern: "remainders stored in a map" },
];

export const template = {
  category: "Prefix sum",
  pattern: "Prefix remainder map",
  templateName: "prefix-remainder-map",
  title: "Make Sum Divisible by P",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Longest kept", text: "Return the length that remains instead." },
    { name: "Other divisor", text: "Change p and keep the same map." },
  ],
  patterns: [
    { name: "Target remainder", text: "Look for prefix remainder minus total remainder." },
    { name: "Store latest index", text: "Keep the latest index for each remainder." },
  ],
};
