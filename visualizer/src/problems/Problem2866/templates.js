// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "monotonic stack on heights" },
  { number: 907, title: "Sum of Subarray Minimums", relation: 'similar_to', pattern: "stack-based running sums" },
  { number: 42, title: "Trapping Rain Water", relation: 'similar_to', pattern: "left and right limits" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Prefix and suffix totals with stacks",
  templateName: "beautiful-towers-ii",
  title: "Beautiful Towers II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Large input", text: "Use stacks so each side is computed in one pass." },
    { name: "Valley", text: "Flip the stack direction to build a valley." },
  ],
  patterns: [
    { name: "Left total", text: "Store the best total ending at each index from the left." },
    { name: "Combine", text: "Add left and right totals at the peak and remove the doubled peak." },
  ],
};
