// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Digit by digit addition with carry",
  templateName: "add-binary-carry",
  title: "Add Binary",
  similarProblems: [
    { number: 2, title: "Add Two Numbers", relation: 'similar_to', pattern: "digit by digit addition with carry" },
    { number: 66, title: "Plus One", relation: 'similar_to', pattern: "digit by digit addition with carry" },
    { number: 43, title: "Multiply Strings", relation: 'similar_to', pattern: "digit by digit addition with carry" },
  ],
  code: python,
  commonChanges: [
    { name: "Base", text: "Change the base from two to ten for decimal strings." },
    { name: "Linked digits", text: "Walk linked nodes instead of string positions." },
  ],
  patterns: [
    { name: "Reverse walk", text: "Start from the least significant end of both strings." },
    { name: "Carry", text: "Carry the overflow bit into the next position." },
  ],
};
