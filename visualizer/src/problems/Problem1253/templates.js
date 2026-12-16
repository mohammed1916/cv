// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Fill forced then split",
  templateName: "problem1253-main",
  title: "Reconstruct a 2-Row Binary Matrix",
  similarProblems: [
    {
      "number": 406,
      "title": "Queue Reconstruction by Height",
      "relation": "similar_to",
      "pattern": "greedy reconstruction"
    },
    {
      "number": 455,
      "title": "Assign Cookies",
      "relation": "similar_to",
      "pattern": "greedy matching"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Different tie rule", text: "Alternate which row gets the single ones if any valid answer is allowed." },
    { name: "Feasibility only", text: "Check the totals without building the matrix." },
  ],
  patterns: [
    { name: "Forced columns first", text: "A column sum of two forces both cells." },
    { name: "Spend the larger need", text: "Give each single column to the row with more ones still needed." },
  ],
};
