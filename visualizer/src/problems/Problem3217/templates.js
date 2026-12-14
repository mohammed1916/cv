import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "delete-nodes-from-linked-list-present-in-array",
  title: "Delete Nodes From Linked List Present in Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Delete Nodes From Linked List Present in Array", text: "Put the forbidden values in a set, then keep only the list nodes whose values are not in it." }],
};
