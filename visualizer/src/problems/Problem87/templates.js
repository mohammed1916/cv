// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Split and compare",
  templateName: "scramble-split-memo",
  title: "Scramble String",
  similarProblems: [
    { number: 97, title: "Interleaving String", relation: 'similar_to', pattern: "split and compare" },
    { number: 72, title: "Edit Distance", relation: 'similar_to', pattern: "split and compare" },
    { number: 95, title: "Unique Binary Search Trees II", relation: 'similar_to', pattern: "split and compare" },
  ],
  code: python,
  commonChanges: [
    { name: "Letter check", text: "Reject early if the sorted letters differ." },
    { name: "Table form", text: "Fill a length by start by start table bottom up." },
  ],
  patterns: [
    { name: "Split point", text: "Try every split position of the two strings." },
    { name: "Two pairings", text: "Compare same order and swapped order for each split." },
  ],
};
