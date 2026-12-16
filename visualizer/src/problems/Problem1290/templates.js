// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Running binary value",
  templateName: "problem1290-main",
  title: "Convert Binary Number in a Linked List to Integer",
  similarProblems: [
    {
      "number": 2,
      "title": "Add Two Numbers",
      "relation": "similar_to",
      "pattern": "digit by digit on a list"
    },
    {
      "number": 445,
      "title": "Add Two Numbers II",
      "relation": "similar_to",
      "pattern": "digit by digit on a list"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Other base", text: "Replace the multiplier 2 with the new base." },
    { name: "Reverse order", text: "If the head is the low bit, add bit times a growing power." },
  ],
  patterns: [
    { name: "Shift and add", text: "value = value * 2 + bit." },
    { name: "One pass", text: "Visit each node once." },
  ],
};
