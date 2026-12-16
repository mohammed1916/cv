// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Counting",
  pattern: "Count then max",
  templateName: "problem1133-count-then-max",
  title: "Largest unique number",
  similarProblems: [
    { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "count with a hash map" },
    { number: 136, title: "Single Number", relation: 'similar_to', pattern: "find a value that appears once" },
  ],
  code: python,
  commonChanges: [
    { name: "Empty", text: "Return minus one when nothing is unique." },
    { name: "Smallest", text: "Use min for the smallest unique." },
  ],
  patterns: [
    { name: "Counter", text: "Count with a map." },
    { name: "Max of count one", text: "Take the maximum over keys with count one." },
  ],
};
