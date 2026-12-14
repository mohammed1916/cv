import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "apply-discount-every-n-orders",
  title: "Apply Discount Every n Orders",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Apply Discount Every n Orders", text: "A cashier gives a percentage discount to every nth customer; keep a customer counter and a price lookup table." }],
};
