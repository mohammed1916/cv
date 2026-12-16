import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Queue",
  pattern: "Two waiting queues",
  templateName: "design-ride-sharing-system",
  title: "Design Ride Sharing System",
  similarProblems: [
    { number: 622, title: "Design Circular Queue", relation: "similar_to", pattern: "a class built around a first-in first-out queue" },
    { number: 232, title: "Implement Queue using Stacks", relation: "similar_to", pattern: "design class with queue operations" },
  ],
  code: python,
  commonChanges: [
    { name: "Priority matching", text: "Use a heap per side if the match should pick the best-rated rider or driver, not the earliest." },
    { name: "Constant-time cancel", text: "Mark cancelled riders and skip them lazily when they reach the front." },
    { name: "Location rule", text: "Bucket queues by region when matches must be local." },
  ],
  patterns: [
    { name: "Pair the fronts", text: "A match pops the oldest driver and the oldest rider; if either queue is empty return a sentinel." },
    { name: "Cancel anywhere", text: "Remove a waiting rider by id; only a rider still waiting can be cancelled." },
  ],
};
