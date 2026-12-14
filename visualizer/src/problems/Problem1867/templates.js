// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Per-order averages then compare",
  templateName: "orders-with-maximum-quantity-above-average",
  title: "Orders With Maximum Quantity Above Average",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Per-order averages then compare", text: "Compute each order's average quantity, take the maximum, and keep orders whose maximum exceeds it." },
  ],
};
