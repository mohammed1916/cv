import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Prefix Sums",
  pattern: "Left sum versus right product",
  templateName: "pivot-prefix-balance",
  title: "Find the smallest balanced index",
  similarProblems: [
    { number: 724, title: "Find Pivot Index", relation: "similar_to", pattern: "left sum equals a right-side quantity" },
    { number: 238, title: "Product of Array Except Self", relation: "similar_to", pattern: "suffix products for every index" },
    { number: 1991, title: "Find the Middle Index in Array", relation: "similar_to", pattern: "prefix sum balance" },
  ],
  code: python,
  commonChanges: [
    { name: "Sum on both sides", text: "Replace the product by a suffix sum, which is the pivot index problem." },
    { name: "Largest index", text: "Scan from the right to return the last balanced index instead." },
    { name: "Overflow", text: "Cap the product at total plus one so it never grows past the point where a match is possible." },
  ],
  patterns: [
    { name: "Suffix products", text: "Precompute right products so each balance test is O(1)." },
    { name: "Cap the product", text: "Once the product exceeds the whole sum no left sum can match, so cap it." },
  ],
};
