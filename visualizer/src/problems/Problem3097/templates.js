// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: 'Sliding window with bit counts',
  templateName: "shortest-subarray-with-or-at-least-k-ii",
  title: "Shortest Subarray With OR at Least K II",
  similarProblems: [
    { number: 3095, title: 'Shortest Subarray With OR at Least K I', relation: 'variation_of', pattern: 'same goal on small input' },
    { number: 2401, title: 'Longest Nice Subarray', relation: 'similar_to', pattern: 'sliding window over bitwise values' },
  ],
  code: python,
  commonChanges: [
    { name: 'Longest not shortest', text: 'Look for the longest window with OR below k instead.' },
    { name: 'Small input', text: 'A plain double loop is enough when inputs are small.' },
  ],
  patterns: [
    { name: 'Bit counts', text: 'Keep a count of how many window values set each bit.' },
    { name: 'Shrink while valid', text: 'Move the left edge while the OR is still at least k.' },
  ],
};
