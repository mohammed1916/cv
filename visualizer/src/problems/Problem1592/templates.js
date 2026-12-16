// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Even distribution with remainder.
import { python } from './algorithm';

const SIMILAR = [
  { number: 68, title: "Text Justification", relation: 'similar_to', pattern: "spacing words in a line" },
  { number: 151, title: "Reverse Words in a String", relation: 'similar_to', pattern: "splitting words on spaces" },
];

export const template = {
  category: "String",
  pattern: "Even distribution with remainder",
  templateName: "even-spread-remainder",
  title: "Rearrange Spaces Between Words",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Spaces to the front", text: "Put the remainder before the first word." },
    { name: "Line width", text: "Fit words to a given width." },
  ],
  patterns: [
    { name: "Divide and mod", text: "Gap size is spaces divided by gaps; the remainder trails." },
    { name: "Single word", text: "Handle one word separately." },
  ],
};
