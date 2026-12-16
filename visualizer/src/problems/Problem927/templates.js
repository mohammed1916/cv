// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Count and compare",
  templateName: "problem927-count-and-compare",
  title: "Three Equal Parts",
  similarProblems: [
    { number: 1013, title: "Partition Array Into Three Parts With Equal Sum", relation: 'similar_to', pattern: "three equal parts by a running total" },
    { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "compare totals either side of a split" },
  ],
  code: python,
  commonChanges: [
    { name: "Equal parts", text: "The number of ones must split evenly into three groups, else the answer is none." },
    { name: "Trailing zeros", text: "Zeros after the last one must fit in every part." },
  ],
  patterns: [
    { name: "Anchor on ones", text: "Locate the first one of each third and walk the three in step." },
    { name: "Trailing zero gap", text: "The zeros after the last one set how far the cuts may slide." },
  ],
};
