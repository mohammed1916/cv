// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Stack of letters with cancel.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: 'similar_to', pattern: "a stack that cancels neighbours" },
  { number: 20, title: "Valid Parentheses", relation: 'similar_to', pattern: "a stack that matches pairs" },
  { number: 1209, title: "Remove All Adjacent Duplicates in String II", relation: 'similar_to', pattern: "a stack with counts" },
];

export const template = {
  category: "Stack",
  pattern: "Stack of letters with cancel",
  templateName: "cancel-pair-stack",
  title: "Make The String Great",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Same case", text: "Cancel only identical letters." },
    { name: "Group size", text: "Store counts to remove groups of k." },
  ],
  patterns: [
    { name: "Check the top", text: "Compare the new letter with the stack top." },
    { name: "Cascade", text: "A removal may let the next pair cancel." },
  ],
};
