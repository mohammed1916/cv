// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Build the largest string from the letters without repeating any letter more than a limit in a row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 767, title: "Reorganize String", relation: 'similar_to', pattern: "spread letters to avoid repeats" },
  { number: 621, title: "Task Scheduler", relation: 'similar_to', pattern: "spacing repeated items" },
  { number: 1405, title: "Longest Happy String", relation: 'similar_to', pattern: "limit on consecutive letters" },
];

export const template = {
  category: "Greedy",
  pattern: "Largest first with a break letter",
  templateName: "largest-with-break",
  title: "Construct String With Repeat Limit",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different limit", text: "Change the run cap." },
    { name: "Smallest string", text: "Take the smallest letter first." },
  ],
  patterns: [
    { name: "Counts per letter", text: "Keep a counter for each letter." },
    { name: "Break letter", text: "Insert one smaller letter after hitting the cap." },
  ],
};
