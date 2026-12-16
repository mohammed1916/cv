// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Work backwards",
  templateName: "problem991-work-backwards",
  title: "Broken Calculator",
  similarProblems: [
    { number: 397, title: "Integer Replacement", relation: 'similar_to', pattern: "shortest steps by halving" },
    { number: 650, title: "2 Keys Keyboard", relation: 'similar_to', pattern: "minimum steps using doubling" },
  ],
  code: python,
  commonChanges: [
    { name: "Odd target", text: "If the target is odd, add one first, then halve." },
    { name: "Finish", text: "When the target is at most the start, only subtraction is left." },
  ],
  patterns: [
    { name: "Reverse the operations", text: "Halve an even target and add one to an odd one." },
    { name: "Add the difference", text: "Once below the start, the remaining steps are the gap." },
  ],
};
