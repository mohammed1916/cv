// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Index indirection.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1470, title: "Shuffle the Array", relation: 'similar_to', pattern: "build a new array by a rule" },
  { number: 1929, title: "Concatenation of Array", relation: 'similar_to', pattern: "build by index mapping" },
];

export const template = {
  category: "Array",
  pattern: "Index indirection",
  templateName: 'problem1920-main',
  title: "Build Array from Permutation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "In place", text: "Encode two values in one cell." },
    { name: "Rule", text: "Change the lookup." },
  ],
  patterns: [
    { name: "Indirection", text: "Follow the pointer." },
    { name: "Cycle structure", text: "Permutation chains." },
  ],
};
