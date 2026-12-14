import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "abbreviating-the-product-of-a-range",
  title: "Abbreviating the Product of a Range",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Abbreviating the Product of a Range", text: "Count factors of 2 and 5 to strip trailing zeros, then keep the leading digits from logarithms and the tail modulo a power of ten." }],
};
