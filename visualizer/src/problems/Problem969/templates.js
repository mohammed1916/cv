// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sorting",
  pattern: "Selection with flips",
  templateName: "problem969-selection-with-flips",
  title: "Pancake Sorting",
  similarProblems: [
    { number: 912, title: "Sort an Array", relation: 'similar_to', pattern: "general sorting" },
    { number: 75, title: "Sort Colors", relation: 'similar_to', pattern: "sorting with a small operation set" },
  ],
  code: python,
  commonChanges: [
    { name: "Move count", text: "Two flips per value can be reduced if the value is already at its place." },
    { name: "Order", text: "Use the smallest value instead of the largest to sort the other way." },
  ],
  patterns: [
    { name: "Largest to the front", text: "Flip a prefix to bring the largest unsorted value to index 0." },
    { name: "Flip into place", text: "Then flip the whole unsorted prefix to move it to the end." },
  ],
};
