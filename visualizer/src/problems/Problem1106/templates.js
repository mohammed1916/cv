// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Stack parsing",
  pattern: "Evaluate on close",
  templateName: "problem1106-evaluate-on-close",
  title: "Parsing a boolean expression",
  similarProblems: [
    { number: 224, title: "Basic Calculator", relation: 'similar_to', pattern: "parse with a stack" },
    { number: 772, title: "Basic Calculator III", relation: 'similar_to', pattern: "nested expression with operators" },
  ],
  code: python,
  commonChanges: [
    { name: "Operators", text: "Add more operators with their own combine rule." },
    { name: "Recursion", text: "A recursive parser handles nested groups naturally." },
  ],
  patterns: [
    { name: "Stack of tokens", text: "Push tokens and pop on a closing parenthesis." },
    { name: "Combine rule", text: "not, and, or each reduce a list of values." },
  ],
};
