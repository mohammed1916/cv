import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "eat-pizzas",
  title: "Eat Pizzas!",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Eat Pizzas!", text: "Sort the pizzas by weight, let odd days take the heaviest remaining pizza and let even days discard one and take the next." }],
};
