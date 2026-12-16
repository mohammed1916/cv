// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Count letters",
  templateName: "rearrange-characters-to-make-target-string",
  title: "Rearrange Characters to Make Target String",
  similarProblems: [
    { number: 1189, title: "Maximum Number of Balloons", relation: "similar_to", pattern: "smallest ratio of available letters to needed letters" },
    { number: 1160, title: "Find Words That Can Be Formed by Characters", relation: "similar_to", pattern: "compare letter counts against a pool" },
  ],
  code: python,
  commonChanges: [
    { name: "Order matters", text: "If letters must be taken in order, the problem becomes a subsequence count rather than a ratio." },
    { name: "Reuse limits", text: "If each letter can be used only once per copy, divide by the needed count with integer division." },
  ],
  patterns: [
    { name: "Two counters", text: "Count letters of the source and of the target once each." },
    { name: "Min of ratios", text: "The limiting letter decides the answer, so take the smallest quotient." },
  ],
};
