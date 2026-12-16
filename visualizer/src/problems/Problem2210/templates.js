// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 845, title: "Longest Mountain in Array", relation: 'similar_to', pattern: "climb and descend runs" },
  { number: 941, title: "Valid Mountain Array", relation: 'similar_to', pattern: "up then down check" },
  { number: 162, title: "Find Peak Element", relation: 'similar_to', pattern: "compare neighbours" },
];

export const template = {
  category: "Array",
  pattern: "Skip equal neighbours",
  templateName: "count-hills-and-valleys-in-an-array",
  title: "Count Hills and Valleys in an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Strict ends", text: "Ends never count, since one side is missing." },
    { name: "Count peaks only", text: "Keep only the peak branch of the comparison." },
  ],
  patterns: [
    { name: "Plateau as one", text: "Skip equal values so a flat run counts once." },
    { name: "Compare to neighbours", text: "Compare each distinct value with its nearest different neighbour on each side." },
  ],
};
