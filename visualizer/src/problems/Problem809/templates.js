// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 443, title: "String Compression", relation: 'similar_to', pattern: "group equal letters into runs" },
  { number: 38, title: "Count and Say", relation: 'similar_to', pattern: "read runs of equal digits" },
];

export const template = {
  category: "Two pointers",
  pattern: "Compare run-length groups",
  templateName: "expressive-words",
  title: "Expressive Words",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Stretch rule", text: "The rule for how a run may grow is the part that changes between problems." },
    { name: "Count or test", text: "Count matching words or test a single word." },
  ],
  patterns: [
    { name: "Group by run", text: "Compare each run of letters, not each letter." },
    { name: "Run length check", text: "A run may grow only if it ends with length 3 or more." },
  ],
};
