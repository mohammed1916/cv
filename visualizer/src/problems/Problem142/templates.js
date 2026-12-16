// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 141, title: "Linked List Cycle", relation: "similar_to", pattern: "detect whether a cycle exists" },
  { number: 287, title: "Find the Duplicate Number", relation: "similar_to", pattern: "array as a linked list with a cycle" },
  { number: 202, title: "Happy Number", relation: "similar_to", pattern: "detect a loop in a number sequence" },
];

export const template = {
  category: "Two pointers",
  pattern: "Floyd cycle entrance",
  templateName: "floyd-entrance",
  title: "Linked List Cycle II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Detect only", text: "Stop after the first meeting for a yes or no answer." },
    { name: "Cycle length", text: "Walk once around from the meeting point to count the cycle length." },
  ],
  patterns: [
    { name: "Meet, then reset", text: "Reset one pointer to the head and step both together to the entrance." },
    { name: "Distance relation", text: "The head to entrance distance equals the meeting point to entrance distance around the loop." },
  ],
};
