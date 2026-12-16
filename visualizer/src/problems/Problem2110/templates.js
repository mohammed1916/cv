// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the periods in which each price is exactly one lower than the one before.
import { python } from './algorithm';

const SIMILAR = [
  { number: 413, title: "Arithmetic Slices", relation: 'similar_to', pattern: "count runs with a fixed step" },
  { number: 1759, title: "Count Number of Homogenous Substrings", relation: 'similar_to', pattern: "count subarrays inside runs" },
  { number: 978, title: "Longest Turbulent Subarray", relation: 'similar_to', pattern: "extend or reset a run" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Run length ending here",
  templateName: "run-length-dp",
  title: "Number of Smooth Descent Periods of a Stock",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different step", text: "Change the required difference between neighbours." },
    { name: "Longest run", text: "Keep the maximum instead of the sum." },
  ],
  patterns: [
    { name: "Run ending at i", text: "Store the length of the valid run that ends at each day." },
    { name: "Add per day", text: "Each day adds its run length to the total." },
  ],
};
