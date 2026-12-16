// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 394, title: "Decode String", relation: 'similar_to', pattern: "expand a nested encoding" },
  { number: 471, title: "Encode String with Shortest Length", relation: 'similar_to', pattern: "repeat patterns in strings" },
];

export const template = {
  category: "Math",
  pattern: "Unwind with modulo",
  templateName: "decoded-string-at-index",
  title: "Decoded String at Index",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Repeat rule", text: "Digits repeat the text so far; change for other repeat rules." },
    { name: "Zero edge case", text: "k modulo length of zero points at the last letter." },
  ],
  patterns: [
    { name: "Length only", text: "Track the length without building the string." },
    { name: "Reverse walk", text: "Go backwards, dividing the length for digits and reducing it for letters." },
  ],
};
