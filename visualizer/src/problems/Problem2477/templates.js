// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-fuel-cost-to-report-to-the-capital",
  title: "Minimum Fuel Cost to Report to the Capital",
  similarProblems: [
    { number: 979, title: "Distribute Coins in Binary Tree", relation: "similar_to", pattern: "cost per edge from subtree size" },
    { number: 834, title: "Sum of Distances in Tree", relation: "similar_to", pattern: "subtree size aggregates" },
  ],
  code: python,
  commonChanges: [
    { name: "Car capacity", text: "Seats change the ceiling divisor." },
    { name: "Root choice", text: "The capital is the root." },
  ],
  patterns: [
    { name: "Subtree size", text: "Each edge carries the people of its subtree." },
    { name: "Ceiling per edge", text: "Cars on an edge are ceil(size / seats)." },
  ],
};
