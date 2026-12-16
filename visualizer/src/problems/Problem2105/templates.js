// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the refills needed when two people water plants from opposite ends toward the middle.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2079, title: "Watering Plants", relation: 'similar_to', pattern: "refill when the can runs short" },
  { number: 125, title: "Valid Palindrome", relation: 'similar_to', pattern: "two pointers meeting in the middle" },
  { number: 167, title: "Two Sum II - Input Array Is Sorted", relation: 'similar_to', pattern: "pointers converging on a middle" },
];

export const template = {
  category: "Two pointers",
  pattern: "Walk inward from both ends",
  templateName: "two-end-walk",
  title: "Watering Plants II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "One person", text: "Use a single pointer and the same refill rule." },
    { name: "More people", text: "Add more pointers for each section." },
  ],
  patterns: [
    { name: "Converging pointers", text: "Advance left and right until they cross." },
    { name: "Remaining capacity", text: "Subtract each need and refill when short." },
  ],
};
