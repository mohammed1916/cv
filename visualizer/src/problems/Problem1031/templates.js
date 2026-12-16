// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Prefix sums with best earlier window",
  templateName: "problem1031-prefix-sums-with-best-earlier-window",
  title: "Maximum Sum of Two Non-Overlapping Subarrays",
  similarProblems: [
    { number: 689, title: "Maximum Sum of 3 Non-Overlapping Subarrays", relation: 'similar_to', pattern: "best earlier windows" },
    { number: 1477, title: "Find Two Non-overlapping Sub-arrays Each With Target Sum", relation: 'similar_to', pattern: "best non-overlapping pair" },
    { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "window sum" },
  ],
  code: python,
  commonChanges: [
    { name: "Both orders", text: "Try the first window before the second, then swap the lengths." },
    { name: "Window sum", text: "Use prefix sums for the sum of a window." },
  ],
  patterns: [
    { name: "Best window so far", text: "Keep the best sum of any window that ended before this one starts." },
    { name: "Combine", text: "Add it to the current window sum." },
  ],
};
