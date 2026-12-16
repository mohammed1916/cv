// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "extent of a bound" },
  { number: 42, title: "Trapping Rain Water", relation: 'similar_to', pattern: "height limits from both sides" },
  { number: 845, title: "Longest Mountain in Array", relation: 'similar_to', pattern: "mountain shape" },
];

export const template = {
  category: "Array",
  pattern: "Try every peak",
  templateName: "beautiful-towers-i",
  title: "Beautiful Towers I",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Monotonic stack", text: "Replace the quadratic expansion with stacks, as in the faster version." },
    { name: "Other shape", text: "Change the mountain to a valley." },
  ],
  patterns: [
    { name: "Expand", text: "From a peak, cap each height by the previous cap." },
    { name: "Best total", text: "Keep the largest total over peaks." },
  ],
};
