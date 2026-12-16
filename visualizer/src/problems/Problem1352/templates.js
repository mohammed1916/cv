// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Running product with a reset.
import { python } from './algorithm';

const SIMILAR = [
  { number: 238, title: "Product of Array Except Self", relation: "similar_to", pattern: "prefix and suffix products" },
  { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "prefix totals turned into range answers" },
  { number: 713, title: "Subarray Product Less Than K", relation: "similar_to", pattern: "running product over a window" },
];

export const template = {
  category: "Prefix Products",
  pattern: "Running product with a reset",
  templateName: "running-product-with-a-reset",
  title: "Product of the Last K Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Operation", text: "Use a sum instead of a product for the last k totals." },
    { name: "Zero rule", text: "Without zeros no reset is needed." },
  ],
  patterns: [
    { name: "Divide a prefix", text: "The last k product is one prefix divided by another." },
    { name: "Reset on zero", text: "A zero starts a new prefix list." },
  ],
};
