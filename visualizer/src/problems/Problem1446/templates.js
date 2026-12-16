// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Run length scan.
import { python } from './algorithm';

const SIMILAR = [
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "longest run of the same value" },
  { number: 1759, title: "Count Number of Homogenous Substrings", relation: 'similar_to', pattern: "counting runs of equal letters" },
  { number: 443, title: "String Compression", relation: 'similar_to', pattern: "grouping consecutive equal characters" },
];

export const template = {
  category: "String",
  pattern: "Run length scan",
  templateName: "run-length-scan",
  title: "Consecutive Characters",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Run of a target", text: "Count only runs of a chosen letter." },
    { name: "Return the letter", text: "Store the letter of the longest run as well as its length." },
  ],
  patterns: [
    { name: "Reset on change", text: "Start a new run whenever the letter differs." },
    { name: "Track the best", text: "Compare each run length with the best seen." },
  ],
};
