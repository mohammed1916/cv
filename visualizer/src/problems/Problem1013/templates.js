// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Running total with cuts",
  templateName: "problem1013-running-total-with-cuts",
  title: "Partition Array Into Three Parts With Equal Sum",
  similarProblems: [
    { number: 927, title: "Three Equal Parts", relation: 'similar_to', pattern: "split into three matching parts" },
    { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "compare totals either side of a split" },
  ],
  code: python,
  commonChanges: [
    { name: "Target", text: "Divide the total by three; if it does not divide, return false." },
    { name: "Count cuts", text: "Reset the running sum each time the target is reached." },
  ],
  patterns: [
    { name: "Prefix sum", text: "A cut sits where the prefix equals one third." },
    { name: "Need two cuts", text: "At least three parts must form." },
  ],
};
