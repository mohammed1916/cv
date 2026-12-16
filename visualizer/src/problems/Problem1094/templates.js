// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Difference array",
  pattern: "Add at start, subtract at end",
  templateName: "problem1094-add-at-start-subtract-at-end",
  title: "Car pooling",
  similarProblems: [
    { number: 1109, title: "Corporate Flight Bookings", relation: 'similar_to', pattern: "range adds with a difference array" },
    { number: 253, title: "Meeting Rooms II", relation: 'similar_to', pattern: "overlapping intervals" },
  ],
  code: python,
  commonChanges: [
    { name: "Boundary", text: "Drop off at the end before boarding there." },
    { name: "Capacity test", text: "Check the running sum against capacity at each stop." },
  ],
  patterns: [
    { name: "Difference array", text: "Add at the start and subtract at the end." },
    { name: "Prefix sum", text: "Accumulate to get the load at each point." },
  ],
};
