// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 171, title: "Excel Sheet Column Number", relation: "similar_to", pattern: "the reverse conversion" },
  { number: 504, title: "Base 7", relation: "similar_to", pattern: "convert to another base" },
  { number: 12, title: "Integer to Roman", relation: "similar_to", pattern: "build text from a number" },
];

export const template = {
  category: "Math",
  pattern: "Bijective base 26",
  templateName: "excel-title-base26",
  title: "Excel Sheet Column Title",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Base change", text: "Replace 26 and the letter set for another bijective base." },
    { name: "Zero-based", text: "If numbers started at zero, you would not subtract one first." },
  ],
  patterns: [
    { name: "Shift down by one", text: "Subtract one before each division to remove the missing zero." },
    { name: "Build in reverse", text: "Letters come from the last position first, so reverse at the end." },
  ],
};
