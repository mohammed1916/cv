// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Stack",
  pattern: "Evaluate with a stack",
  templateName: "problem1006-evaluate-with-a-stack",
  title: "Clumsy Factorial",
  similarProblems: [
    { number: 150, title: "Evaluate Reverse Polish Notation", relation: 'similar_to', pattern: "stack evaluation" },
    { number: 224, title: "Basic Calculator", relation: 'similar_to', pattern: "operators with precedence" },
    { number: 227, title: "Basic Calculator II", relation: 'similar_to', pattern: "multiply and divide first" },
  ],
  code: python,
  commonChanges: [
    { name: "Operator order", text: "The operator cycle repeats every four numbers." },
    { name: "Divide", text: "Integer division truncates toward zero." },
  ],
  patterns: [
    { name: "Stack of terms", text: "Push add and subtract terms; combine multiply and divide with the top." },
    { name: "Sum at the end", text: "The result is the sum of the stack." },
  ],
};
