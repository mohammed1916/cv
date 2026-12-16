// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// At each position, take a ride that ends there or skip.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1235, title: "Maximum Profit in Job Scheduling", relation: 'similar_to', pattern: "weighted interval choice" },
  { number: 2054, title: "Two Best Non-Overlapping Events", relation: 'similar_to', pattern: "non-overlapping events" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Interval DP by end point",
  templateName: "interval-dp-end",
  title: "Maximum taxi earnings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Limit rides", text: "Limit the number of rides." },
    { name: "Binary search", text: "Search for the last compatible ride." },
  ],
  patterns: [
    { name: "Sort by end", text: "Process rides in end order." },
    { name: "Take or skip", text: "Compare the two choices." },
  ],
};
