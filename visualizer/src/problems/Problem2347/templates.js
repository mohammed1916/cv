// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Count suits and ranks",
  templateName: "best-poker-hand",
  title: "Best Poker Hand",
  similarProblems: [
    { number: 169, title: "Majority Element", relation: "similar_to", pattern: "count occurrences to find the biggest group" },
    { number: 1394, title: "Find Lucky Integer in an Array", relation: "similar_to", pattern: "frequency counts compared to a rule" },
  ],
  code: python,
  commonChanges: [
    { name: "More categories", text: "Add rules for new hand types by checking counts in the same order of strength." },
    { name: "Count of counts", text: "Count the frequency of each rank first, then test the largest frequency." },
  ],
  patterns: [
    { name: "Flush first", text: "If all suits match, report the strongest hand." },
    { name: "Largest rank group", text: "Otherwise the largest group of equal ranks decides the category." },
  ],
};
