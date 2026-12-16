// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Function",
  pattern: "Constant return",
  templateName: "create-hello-world-function",
  title: "Create Hello World Function",
  similarProblems: [
    { number: 2620, title: 'Counter', relation: 'similar_to', pattern: 'return a function from a function' },
    { number: 2665, title: 'Counter II', relation: 'similar_to', pattern: 'return functions that close over a value' },
  ],
  code: python,
  commonChanges: [
    { name: 'Greeting text', text: 'Return a different fixed string without changing the shape of the outer function.' },
    { name: 'Capture a value', text: 'Take a parameter in the outer function so each returned function says something different.' },
  ],
  patterns: [
    { name: "Constant return", text: "Return the literal string on each call." },
    { name: 'Function as a value', text: 'The outer call returns the inner function itself; calling it is a separate step.' },
  ],
};
