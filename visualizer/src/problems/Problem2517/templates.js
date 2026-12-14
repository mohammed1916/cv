import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "maximum-tastiness-of-candy-basket",
  title: "Maximum Tastiness of Candy Basket",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Maximum Tastiness of Candy Basket", text: "Binary search the answer gap and check each candidate with a greedy pick over the sorted prices." }],
};
