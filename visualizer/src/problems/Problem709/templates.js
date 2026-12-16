// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 344, title: "Reverse String", relation: 'similar_to', pattern: "visit each character with a simple rule" },
  { number: 917, title: "Reverse Only Letters", relation: 'similar_to', pattern: "change only some characters, keep the rest" },
];

export const template = {
  category: "String",
  pattern: "Character-by-character transform",
  templateName: "to-lower-case",
  title: "To Lower Case",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different mapping", text: "Swap the range test for another one to make upper case or toggle case." },
    { name: "In place or new string", text: "Build a new list of characters and join them, since strings cannot change in place." },
  ],
  patterns: [
    { name: "Range test", text: "A capital letter lies between A and Z, so the check is a comparison." },
    { name: "Pass-through", text: "Anything outside the range is copied unchanged." },
  ],
};
