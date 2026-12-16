// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Expand groups",
  templateName: "problem1087-expand-groups",
  title: "Brace expansion",
  similarProblems: [
    { number: 17, title: "Letter Combinations of a Phone Number", relation: 'similar_to', pattern: "combine options group by group" },
    { number: 22, title: "Generate Parentheses", relation: 'similar_to', pattern: "generate strings by recursion" },
  ],
  code: python,
  commonChanges: [
    { name: "Nesting", text: "Nested braces need a stack or recursion." },
    { name: "Sorting", text: "Sort each group and the result." },
  ],
  patterns: [
    { name: "Parse groups", text: "Turn the pattern into a list of option lists." },
    { name: "Product", text: "Build words by taking one option per group." },
  ],
};
