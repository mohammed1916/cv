// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Move a split point.
import { python } from './algorithm';

const SIMILAR = [
  { number: 724, title: "Find Pivot Index", relation: "similar_to", pattern: "split where sides balance" },
  { number: 2270, title: "Number of Ways to Split Array", relation: "similar_to", pattern: "prefix against suffix" },
  { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "prefix sums" },
];

export const template = {
  category: "Prefix Counts",
  pattern: "Move a split point",
  templateName: "move-a-split-point",
  title: "Maximum Score After Splitting a String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Score", text: "Use another scoring rule." },
    { name: "Parts", text: "More parts need DP." },
  ],
  patterns: [
    { name: "Total then slide", text: "Start with all ones and update." },
    { name: "Non-empty", text: "Split between positions only." },
  ],
};
