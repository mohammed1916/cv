// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Function',
  pattern: 'Count the arguments',
  templateName: 'problem2703-main',
  title: 'Return Length of Arguments Passed',
  similarProblems: [
    { number: 2797, title: 'Partial Function with Placeholders', relation: 'similar_to', pattern: 'work with the full list of arguments a call receives' },
    { number: 2693, title: 'Call Function with Custom Context', relation: 'similar_to', pattern: 'forward rest arguments to another call' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Use the rest parameter or the arguments length to count the inputs.' },
    { name: 'Skip undefined', text: 'If undefined values should not count, filter them before taking the length.' },
  ],
  patterns: [
    { name: 'Count the arguments', text: 'Use the rest parameter or the arguments length to count the inputs.' },
    { name: 'Explicit undefined counts', text: 'An argument passed as undefined still takes a slot, so it is counted.' },
  ],
};
