import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "String",
  pattern: "Weighted sum modulo 26",
  templateName: "weighted-sum-map",
  title: "Weighted word mapping",
  similarProblems: [
    { number: 804, title: "Unique Morse Code Words", relation: "similar_to", pattern: "map each letter through a table and combine" },
    { number: 1945, title: "Sum of Digits of String After Convert", relation: "similar_to", pattern: "turn letters into values and add them" },
  ],
  code: python,
  commonChanges: [
    { name: "Forward alphabet", text: "Map the remainder to the forward alphabet instead of the reverse order." },
    { name: "Different modulus", text: "Change 26 to the statement modulus and the alphabet size together." },
    { name: "Per-word weights", text: "Use a weight array per word if each word has its own table." },
  ],
  patterns: [
    { name: "Sum, then reduce", text: "Add the letter weights, take the sum mod 26, then pick the letter." },
    { name: "Reverse index", text: "Letter z minus the remainder gives the reverse-alphabet letter." },
  ],
};
