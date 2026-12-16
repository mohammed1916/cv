// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic programming",
  pattern: "Position table per key letter",
  templateName: "position-table-per-key-letter",
  title: "Freedom Trail",
  similarProblems: [
    { number: 72, title: "Edit Distance", relation: 'similar_to', pattern: "position table per key letter" },
    { number: 1143, title: "Longest Common Subsequence", relation: 'similar_to', pattern: "position table per key letter" },
  ],
  code: python,
  commonChanges: [
    { name: "Rotation cost", text: "Change the distance function for another ring type." },
    { name: "Tracked state", text: "The state is key index and ring position." },
  ],
  patterns: [
    { name: "Circular distance", text: "Distance between two ring slots is the smaller of the two directions." },
    { name: "Positions by letter", text: "Store the ring positions of each letter for quick lookup." },
  ],
};
