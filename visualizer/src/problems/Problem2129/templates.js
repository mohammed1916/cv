// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Capitalize each word of a title according to its length.
import { python } from './algorithm';

const SIMILAR = [
  { number: 709, title: "To Lower Case", relation: 'similar_to', pattern: "character case changes" },
  { number: 520, title: "Detect Capital", relation: 'similar_to', pattern: "capital letter rules" },
  { number: 151, title: "Reverse Words in a String", relation: 'similar_to', pattern: "split a sentence into words" },
];

export const template = {
  category: "String",
  pattern: "Split and transform",
  templateName: "split-transform-join",
  title: "Capitalize the Title",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different length rule", text: "Change the length threshold." },
    { name: "Keep original case", text: "Only change the first letter." },
  ],
  patterns: [
    { name: "Split, map, join", text: "Transform each word then rejoin with spaces." },
    { name: "Length threshold", text: "Branch on word length." },
  ],
};
