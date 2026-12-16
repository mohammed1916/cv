// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Test blocks with a mask.
import { python } from './algorithm';

const SIMILAR = [
  { number: 605, title: "Can Place Flowers", relation: "similar_to", pattern: "check free spots in a row" },
  { number: 1349, title: "Maximum Students Taking Exam", relation: "similar_to", pattern: "row masks with seat rules" },
  { number: 455, title: "Assign Cookies", relation: "similar_to", pattern: "greedy matching of items" },
];

export const template = {
  category: "Bitmask",
  pattern: "Test blocks with a mask",
  templateName: "test-blocks-with-a-mask",
  title: "Cinema Seat Allocation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Group size", text: "Change the block width and its masks." },
    { name: "Aisles", text: "Move the aisle to change the allowed blocks." },
  ],
  patterns: [
    { name: "Only reserved rows", text: "Rows without reservations use a formula." },
    { name: "Three blocks", text: "Check the left, middle and right blocks." },
  ],
};
