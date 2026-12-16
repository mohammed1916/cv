import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Function",
  pattern: "Function approach",
  templateName: "partial-function-with-placeholders",
  title: "Partial Function with Placeholders",
  similarProblems: [
    { number: 2693, title: 'Call Function with Custom Context', relation: 'similar_to', pattern: 'forward a mix of stored and later arguments to a call' },
    { number: 2703, title: 'Return Length of Arguments Passed', relation: 'similar_to', pattern: 'work with the list of arguments a call receives' },
  ],
  code: python,
  commonChanges: [
    { name: 'Placeholder value', text: 'Change which marker value means an empty slot.' },
    { name: 'Extra later arguments', text: 'Append any later arguments that remain after every placeholder is filled.' },
  ],
  patterns: [
    { name: "Fill slots in order", text: "Fix some arguments now; each later argument fills the next placeholder slot from left to right." },
    { name: 'Leftover arguments', text: 'Later arguments beyond the number of placeholders are added after the fixed list.' },
  ],
};
