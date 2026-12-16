// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Sort by value with caps",
  templateName: "problem1090-sort-by-value-with-caps",
  title: "Largest values from labels",
  similarProblems: [
    { number: 1029, title: "Two City Scheduling", relation: 'similar_to', pattern: "sort by value and take greedily" },
    { number: 1710, title: "Maximum Units on a Truck", relation: 'similar_to', pattern: "sort by value and take under a limit" },
  ],
  code: python,
  commonChanges: [
    { name: "Cap per label", text: "Track a counter per label." },
    { name: "Total cap", text: "Stop when the total chosen reaches the limit." },
  ],
  patterns: [
    { name: "Sort descending", text: "Highest values come first." },
    { name: "Counter map", text: "Skip labels that reached their cap." },
  ],
};
