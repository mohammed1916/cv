import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Design",
  pattern: "Map of active items with scan",
  templateName: "problem3885-main",
  title: "Design Event Manager",
  similarProblems: [
    { number: 1845, title: "Seat Reservation Manager", relation: "similar_to", pattern: "design class that always takes the best available item" },
    { number: 355, title: "Design Twitter", relation: "similar_to", pattern: "a class whose methods update and read records" },
    { number: 1797, title: "Design Authentication Manager", relation: "similar_to", pattern: "keep records by id with updates" },
  ],
  code: python,
  commonChanges: [
    { name: "Heap for fast poll", text: "Keep a max-heap with lazy deletion so poll is O(log n)." },
    { name: "Lowest priority first", text: "Poll the smallest priority instead of the highest." },
    { name: "Tie-break change", text: "Break ties by the larger id by changing the sort key." },
  ],
  patterns: [
    { name: "Id to priority map", text: "Updates are map writes and polls scan or heap the active entries." },
    { name: "Tie-break", text: "The highest priority wins; on a tie the smaller id wins." },
  ],
};
