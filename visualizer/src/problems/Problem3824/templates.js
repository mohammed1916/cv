import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Binary Search",
  pattern: "Binary search on k",
  templateName: "approach-binary-search-on-k",
  title: "Minimum K to Reduce Array Within Limit",
  similarProblems: [
    { number: 875, title: "Koko Eating Bananas", relation: "similar_to", pattern: "smallest speed so that the sum of ceiling divisions fits a limit" },
    { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: "similar_to", pattern: "binary search on an answer with a monotone check" },
  ],
  code: python,
  commonChanges: [
    { name: "Different limit", text: "Replace k squared with another function of k, such as a fixed budget; the check stays monotone as long as it is non-decreasing in k." },
    { name: "Floor instead of ceiling", text: "Use floor division in the cost and the monotone direction is unchanged." },
    { name: "Search range", text: "Tighten the bounds from the array maximum and length to shrink the number of probes." },
  ],
  patterns: [
    { name: "Monotone check", text: "If k works, any larger k also works, so the answer is the first k that passes." },
    { name: "Cost of a probe", text: "Each probe sums the ceiling divisions of all values, so the total is O(n log range)." },
  ],
};
