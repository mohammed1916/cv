// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Pair up mismatches",
  templateName: "problem1247-main",
  title: "Minimum Swaps to Make Strings Equal",
  similarProblems: [
    {
      "number": 1963,
      "title": "Minimum Number of Swaps to Make the String Balanced",
      "relation": "similar_to",
      "pattern": "count mismatches and pair them"
    },
    {
      "number": 765,
      "title": "Couples Holding Hands",
      "relation": "similar_to",
      "pattern": "swap counting"
    }
  ],
  code: python,
  commonChanges: [
    { name: "More letters", text: "With more symbols, group mismatches by their pair type." },
    { name: "Only count", text: "Skip the pairing and use the formula on the two counts." },
  ],
  patterns: [
    { name: "Count the two mismatch types", text: "Only x-over-y and y-over-x mismatches matter." },
    { name: "Odd total fails", text: "An odd number of mismatches cannot be fixed." },
  ],
};
