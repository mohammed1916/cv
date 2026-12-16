// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Stack reversal",
  templateName: "problem1265-main",
  title: "Print Immutable Linked List in Reverse",
  similarProblems: [
    {
      "number": 206,
      "title": "Reverse Linked List",
      "relation": "similar_to",
      "pattern": "reverse the order"
    },
    {
      "number": 234,
      "title": "Palindrome Linked List",
      "relation": "similar_to",
      "pattern": "stack or reverse for comparison"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Recursive form", text: "Recurse to the end, then print on the way back." },
    { name: "Square-root blocks", text: "Group nodes into blocks to use less memory." },
  ],
  patterns: [
    { name: "Push then pop", text: "A stack returns items in reverse order." },
    { name: "Call stack", text: "Recursion uses the call stack in the same way." },
  ],
};
