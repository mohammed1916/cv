import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "products-worth-over-invoices",
  title: "Product",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Product", text: "Shows how invoice totals are summed per product through a left join, so products with no invoices show zero instead of disappearing. The sample is an invented set of products and invoices." }],
};
