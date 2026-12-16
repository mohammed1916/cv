// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Floor then fix",
  templateName: "problem1058-floor-then-fix",
  title: "Minimize rounding error to meet target",
  similarProblems: [
    { number: 1005, title: "Maximize Sum Of Array After K Negations", relation: 'similar_to', pattern: "greedy choice by the smallest cost" },
    { number: 1029, title: "Two City Scheduling", relation: 'similar_to', pattern: "sort by the cost of switching" },
  ],
  code: python,
  commonChanges: [
    { name: "Cost to switch", text: "Sort by the extra error for rounding up instead of down." },
    { name: "Feasibility", text: "Check the total of floors and ceilings brackets the target." },
  ],
  patterns: [
    { name: "Fractional parts", text: "Work with the fractional part of each price." },
    { name: "Sort the swap cost", text: "Pay the cheapest upgrades first." },
  ],
};
