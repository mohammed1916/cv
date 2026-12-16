// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Smaller of two remainders.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "a greedy fill of supply and demand" },
  { number: 1029, title: "Two City Scheduling", relation: 'similar_to', pattern: "a greedy assignment" },
];

export const template = {
  category: "Greedy",
  pattern: "Smaller of two remainders",
  templateName: "min-of-remainders",
  title: "Find Valid Matrix Given Row and Column Sums",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Zero cells", text: "Leave the unused cells as zero." },
    { name: "Different totals", text: "Check the totals before filling." },
  ],
  patterns: [
    { name: "Take the smaller", text: "Fill until one of the two sums is used up." },
    { name: "Subtract from both", text: "Each fill reduces the row and the column." },
  ],
};
