// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "extent where a value is the minimum" },
  { number: 907, title: "Sum of Subarray Minimums", relation: 'similar_to', pattern: "extent of each minimum" },
  { number: 739, title: "Daily Temperatures", relation: 'similar_to', pattern: "monotonic stack on a list" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Window where each value is the minimum",
  templateName: "subarray-with-elements-greater-than-varying-threshold",
  title: "Subarray With Elements Greater Than Varying Threshold",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Smaller than", text: "Flip the comparison to test values below a bound." },
    { name: "Return length", text: "Return the length instead of whether it exists." },
  ],
  patterns: [
    { name: "Extent", text: "Find the widest window where each value is the minimum." },
    { name: "Test", text: "The window passes when the minimum times its length exceeds the threshold." },
  ],
};
