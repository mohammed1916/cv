// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compare with the value m ahead.
import { python } from './algorithm';

const SIMILAR = [
  { number: 459, title: "Repeated Substring Pattern", relation: 'similar_to', pattern: "a repeated block" },
  { number: 28, title: "Find the Index of the First Occurrence in a String", relation: 'similar_to', pattern: "matching a pattern against text" },
];

export const template = {
  category: "Array",
  pattern: "Compare with the value m ahead",
  templateName: "match-m-ahead",
  title: "Detect Pattern of Length M Repeated K or More Times",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Any pattern", text: "Check every length that divides the array." },
    { name: "Count only", text: "Return the number of repeats instead." },
  ],
  patterns: [
    { name: "Offset match", text: "Compare each position with its partner m positions ahead." },
    { name: "Streak of matches", text: "A streak long enough proves the repeat." },
  ],
};
