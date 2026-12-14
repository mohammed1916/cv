import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "find-loyal-customers",
  title: "Find Loyal Customers",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Find Loyal Customers", text: "Teaching rule: a customer is loyal when at least three purchases fall inside the last 10 days up to a chosen date. Count the purchases in the window, then keep the customers that reach the minimum." }],
};
