// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 168, title: "Excel Sheet Column Title", relation: "similar_to", pattern: "the reverse conversion" },
  { number: 8, title: "String to Integer (atoi)", relation: "similar_to", pattern: "accumulate a number from characters" },
  { number: 13, title: "Roman to Integer", relation: "similar_to", pattern: "convert text to a number" },
];

export const template = {
  category: "Math",
  pattern: "Base 26 accumulation",
  templateName: "excel-number-base26",
  title: "Excel Sheet Column Number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Alphabet size", text: "Change 26 and the letter offset for another symbol set." },
    { name: "Overflow", text: "Use a larger integer if the title may be longer." },
  ],
  patterns: [
    { name: "Horner style", text: "Each letter shifts the total by one base-26 digit." },
    { name: "Letter value", text: "Take the letter minus A, plus one." },
  ],
};
