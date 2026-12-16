import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Math",
  pattern: "Binary search with bit counting",
  templateName: "maximum-number-that-sum-of-the-prices-is-less-than-or-equal-to-k",
  title: "Maximum Number That Sum of the Prices Is Less Than or Equal to K",
  similarProblems: [
    { number: 233, title: "Number of Digit One", relation: "similar_to", pattern: "count set bits or digits per position" },
    { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: "similar_to", pattern: "binary search on a monotone answer" },
  ],
  code: python,
  commonChanges: [
    { name: "Other price rule", text: "Price positions at multiples of x; changing x changes which bit positions count." },
    { name: "Upper bound", text: "Raise the search bound if k is larger." },
  ],
  patterns: [
    { name: "Binary search with bit counting", text: "Binary search on the answer and count the set bits at the selected positions in closed form." },
    { name: "Binary search", text: "The total price grows with the number, so binary search the largest valid number." },
    { name: "Count per bit", text: "Count set bits at each position using the block formula." },
  ],
};
