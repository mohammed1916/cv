// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Quarter jump in a sorted array",
  templateName: "problem1287-main",
  title: "Element Appearing More Than 25% In Sorted Array",
  similarProblems: [
    {
      "number": 169,
      "title": "Majority Element",
      "relation": "similar_to",
      "pattern": "frequent value"
    },
    {
      "number": 34,
      "title": "Find First and Last Position of Element in Sorted Array",
      "relation": "similar_to",
      "pattern": "range of equal values in a sorted array"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Other fraction", text: "Use a jump of length divided by the new fraction." },
    { name: "Counting", text: "Count frequencies with a map for unsorted input." },
  ],
  patterns: [
    { name: "Sorted blocks", text: "Equal values form one block." },
    { name: "Fixed offset", text: "Compare each value with the one a quarter ahead." },
  ],
};
