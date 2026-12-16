// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Stack",
  pattern: "Pop on match",
  templateName: "problem1047-pop-on-match",
  title: "Remove all adjacent duplicates in a string",
  similarProblems: [
    { number: 1209, title: "Remove All Adjacent Duplicates in String II", relation: 'similar_to', pattern: "pop a run of equal letters using counts" },
    { number: 20, title: "Valid Parentheses", relation: 'similar_to', pattern: "stack that reacts to the next character" },
  ],
  code: python,
  commonChanges: [
    { name: "Run length", text: "For groups longer than two, store counts with each stack entry." },
    { name: "Different pair rule", text: "Replace equality with a different cancel rule for the top and new symbol." },
  ],
  patterns: [
    { name: "Stack as result", text: "The stack is the answer string when the scan ends." },
    { name: "Cascade removal", text: "Popping automatically handles pairs created by earlier removals." },
  ],
};
