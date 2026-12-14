import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "products-price-for-each-store",
  title: "Product",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Product", text: "SQL walkthrough: turn one row per product and store into one row per product with a column for each store, leaving NULL where a store has no price." }],
};
