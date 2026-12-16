// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Digit counting",
  pattern: "Count by position",
  templateName: "problem1067-count-by-position",
  title: "Digit count in range",
  similarProblems: [
    { number: 233, title: "Number of Digit One", relation: 'similar_to', pattern: "count a digit across positions" },
    { number: 902, title: "Numbers At Most N Given Digit Set", relation: 'similar_to', pattern: "count by digit position" },
  ],
  code: python,
  commonChanges: [
    { name: "Digit zero", text: "Zero needs a leading-zero rule." },
    { name: "Range", text: "Answer for high minus the answer for low minus one." },
  ],
  patterns: [
    { name: "Per-position count", text: "Split each position into high, current and low parts." },
    { name: "Prefix difference", text: "Counting up to a bound twice gives a range." },
  ],
};
