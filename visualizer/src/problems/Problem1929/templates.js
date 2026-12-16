// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Index mapping.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1920, title: "Build Array from Permutation", relation: 'similar_to', pattern: "new array by index rule" },
  { number: 1470, title: "Shuffle the Array", relation: 'similar_to', pattern: "interleave positions" },
];

export const template = {
  category: "Array",
  pattern: "Index mapping",
  templateName: 'problem1929-main',
  title: "Concatenation of Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Copies", text: "More copies." },
    { name: "In place", text: "Extend the array." },
  ],
  patterns: [
    { name: "Twin index", text: "i and i + n." },
    { name: "Modulo", text: "Index mod n." },
  ],
};
