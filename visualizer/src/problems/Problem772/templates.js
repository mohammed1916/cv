// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: operator precedence.
import { python } from './algorithm'

const SIMILAR = [
  { number: 224, title: "Basic Calculator", relation: 'similar_to', pattern: "same operator precedence idea" },
  { number: 227, title: "Basic Calculator II", relation: 'similar_to', pattern: "same operator precedence idea" },
];

export const template = {
  category: "Stack",
  pattern: "Operator precedence",
  templateName: "calculator-stack",
  title: "Basic Calculator III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Parentheses", text: "Recurse on the inside of each pair." },
    { name: "Precedence", text: "Apply times and divide immediately, defer plus and minus." },
  ],
  patterns: [
    { name: "Stack of terms", text: "Push each term and sum at the end." },
    { name: "Previous operator", text: "Remember the last operator while reading each number." },
  ],
};
