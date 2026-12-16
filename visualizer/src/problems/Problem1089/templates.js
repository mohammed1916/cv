// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Two pointers",
  pattern: "Fill from the back",
  templateName: "problem1089-fill-from-the-back",
  title: "Duplicate zeros",
  similarProblems: [
    { number: 283, title: "Move Zeroes", relation: 'similar_to', pattern: "in-place shifting" },
    { number: 26, title: "Remove Duplicates from Sorted Array", relation: 'similar_to', pattern: "read and write pointers" },
  ],
  code: python,
  commonChanges: [
    { name: "Extra copies", text: "Use a count other than one for a different repeat rule." },
    { name: "Boundary", text: "Handle the last zero that does not fit." },
  ],
  patterns: [
    { name: "Count then fill", text: "Count zeros to find the final length, then write backward." },
    { name: "Two pointers", text: "A read pointer and a write pointer move at different speeds." },
  ],
};
