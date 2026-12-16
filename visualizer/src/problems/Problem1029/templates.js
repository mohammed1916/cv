// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Sort by cost difference",
  templateName: "problem1029-sort-by-cost-difference",
  title: "Two City Scheduling",
  similarProblems: [
    { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "sort then greedy matching" },
    { number: 630, title: "Course Schedule III", relation: 'similar_to', pattern: "greedy choice with sorting" },
  ],
  code: python,
  commonChanges: [
    { name: "Sort key", text: "Sort by cost A minus cost B." },
    { name: "Half and half", text: "The first half goes to city A and the rest to city B." },
  ],
  patterns: [
    { name: "Savings gap", text: "Prefer sending people where they are relatively cheaper." },
    { name: "Split the sorted list", text: "Cut the sorted list in the middle." },
  ],
};
