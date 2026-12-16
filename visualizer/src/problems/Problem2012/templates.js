// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compare each element with prefix and suffix extremes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 238, title: "Product of Array Except Self", relation: 'similar_to', pattern: "prefix and suffix pass" },
  { number: 42, title: "Trapping Rain Water", relation: 'similar_to', pattern: "prefix and suffix maxima" },
];

export const template = {
  category: "Prefix and suffix",
  pattern: "Prefix max and suffix min",
  templateName: "prefix-suffix-extreme",
  title: "Sum of beauty",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other score", text: "Change the beauty rule." },
    { name: "One pass", text: "Compute the suffix on the fly." },
  ],
  patterns: [
    { name: "Left max", text: "Prefix maximum." },
    { name: "Right min", text: "Suffix minimum." },
  ],
};
