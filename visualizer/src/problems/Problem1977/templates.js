// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compare each new number with the previous one over every split.
import { python } from './algorithm';

const SIMILAR = [
  { number: 91, title: "Decode Ways", relation: 'similar_to', pattern: "counts ways to split digits" },
  { number: 1416, title: "Restore The Array", relation: 'similar_to', pattern: "counts splits with a numeric limit" },
];

export const template = {
  category: "Dynamic programming on strings",
  pattern: "Split count with comparisons",
  templateName: "split-count-dp",
  title: "Ways to separate numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Strictly increasing", text: "Change the comparison to strict." },
    { name: "Modulo", text: "Take each count modulo the required prime." },
  ],
  patterns: [
    { name: "Substring compare", text: "Compare equal-length substrings as numbers." },
    { name: "Prefix sums", text: "Sum over valid previous lengths quickly." },
  ],
};
